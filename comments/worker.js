import { DurableObject } from 'cloudflare:workers';

const encoder = new TextEncoder();
const publicFields = 'id, name, body, created_at, updated_at';
const response = (body, status = 200) => Response.json(body, { status });

async function passwordHash(password, salt) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
  return crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 100_000 }, key, 256);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    if (origin && origin !== env.ALLOWED_ORIGIN && origin !== env.CUSTOM_ORIGIN) return response({ error: 'origin' }, 403);
    const match = new URL(request.url).pathname.match(/^\/comments\/([a-z0-9-]{1,120})(?:\/([a-f0-9-]{36}))?$/);
    if (!match) return response({ error: 'notFound' }, 404);
    const [, slug, id] = match;
    const headers = {
      'Access-Control-Allow-Origin': origin ?? env.ALLOWED_ORIGIN,
      'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Cache-Control': 'no-store',
      Vary: 'Origin',
      'Vary': 'Origin',
    };
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    if (request.method !== 'GET') {
      if (!origin || !((request.method === 'POST' && !id) || (request.method === 'PATCH' && id))) {
        return Response.json({ error: 'method' }, { status: 405, headers });
      }
      const key = request.headers.get('CF-Connecting-IP') ?? 'local';
      if (!(await env.COMMENT_WRITES.limit({ key })).success) {
        return Response.json({ error: 'rate' }, { status: 429, headers });
      }
    }
    const result = await env.THREADS.getByName(slug).fetch(request);
    return new Response(result.body, { status: result.status, headers: { ...headers, 'Content-Type': 'application/json' } });
  },
};

export class CommentThread extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS comments (
      id TEXT PRIMARY KEY, name TEXT NOT NULL, body TEXT NOT NULL,
      salt BLOB NOT NULL, hash BLOB NOT NULL, created_at TEXT NOT NULL, updated_at TEXT
    )`);
  }

  async fetch(request) {
    if (request.method === 'GET') {
      return response(this.sql.exec(`SELECT ${publicFields} FROM comments ORDER BY created_at DESC, id DESC LIMIT 100`).toArray());
    }
    if (!request.headers.get('Content-Type')?.startsWith('application/json')) {
      return response({ error: 'invalid' }, 400);
    }
    let data;
    try {
      const reader = request.body?.getReader();
      if (!reader) throw new Error('Missing body');
      let size = 0;
      const chunks = [];
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > 16_384) {
          await reader.cancel();
          return response({ error: 'invalid' }, 413);
        }
        chunks.push(value);
      }
      data = JSON.parse(await new Blob(chunks).text());
    } catch {
      return response({ error: 'invalid' }, 400);
    }
    const { name, body, password } = data ?? {};
    if (typeof name !== 'string' || !name.trim() || name.trim().length > 40 ||
        typeof body !== 'string' || !body.trim() || body.trim().length > 2000 ||
        typeof password !== 'string' || password.length < 8 || password.length > 128) {
      return response({ error: 'invalid' }, 400);
    }
    const now = new Date().toISOString();
    if (request.method === 'POST') {
      const id = crypto.randomUUID();
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const hash = await passwordHash(password, salt);
      this.sql.exec('INSERT INTO comments VALUES (?, ?, ?, ?, ?, ?, NULL)', id, name.trim(), body.trim(), salt, hash, now);
      return response(this.sql.exec(`SELECT ${publicFields} FROM comments WHERE id = ?`, id).one(), 201);
    }

    const id = new URL(request.url).pathname.split('/').at(-1);
    const record = this.sql.exec('SELECT salt, hash FROM comments WHERE id = ?', id).toArray()[0];
    if (!record) return response({ error: 'notFound' }, 404);
    const hash = await passwordHash(password, record.salt);
    if (!crypto.subtle.timingSafeEqual(hash, record.hash)) return response({ error: 'password' }, 403);
    this.sql.exec('UPDATE comments SET name = ?, body = ?, updated_at = ? WHERE id = ?', name.trim(), body.trim(), now, id);
    return response(this.sql.exec(`SELECT ${publicFields} FROM comments WHERE id = ?`, id).one());
  }
}
