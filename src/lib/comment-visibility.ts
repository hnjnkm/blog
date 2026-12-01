// Comments the site owner asked to remove from public listings.
const hiddenCommentIds = new Set([
  '3de1fb69-59a6-496f-a4a6-570c316b9ade',
  '5f1f7c3f-7ca4-476a-baf2-158f86fa8855',
]);

export function isPublicComment(comment: { id: string }): boolean {
  return !hiddenCommentIds.has(comment.id);
}
