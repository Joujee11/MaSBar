import type { LunchPost } from '@/src/types/lunch';

export function mergeFeed(myPosts: LunchPost[], mockPosts: LunchPost[]): LunchPost[] {
  return [...myPosts, ...mockPosts].sort((a, b) => b.createdAt - a.createdAt);
}
