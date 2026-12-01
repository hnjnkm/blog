// The synthetic comment used to test the homepage's latest comments.
const testCommentId = '3de1fb69-59a6-496f-a4a6-570c316b9ade';

export function isPublicComment(comment: { id: string }): boolean {
  return comment.id !== testCommentId;
}
