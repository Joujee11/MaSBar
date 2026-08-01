import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

import type { LunchPost } from '@/src/types/lunch';

type PostsContextValue = {
  displayName: string;
  setDisplayName: (name: string) => void;
  myPosts: LunchPost[];
  addPost: (input: Omit<LunchPost, 'id' | 'createdAt' | 'isMock'>) => void;
};

const PostsContext = createContext<PostsContextValue | null>(null);

export function PostsProvider({ children }: { children: ReactNode }) {
  const [displayName, setDisplayName] = useState('You');
  const [myPosts, setMyPosts] = useState<LunchPost[]>([]);

  const addPost = useCallback(
    (input: Omit<LunchPost, 'id' | 'createdAt' | 'isMock'>) => {
      const post: LunchPost = {
        ...input,
        id: `user-${Date.now()}`,
        createdAt: Date.now(),
      };
      setMyPosts((prev) => [post, ...prev]);
    },
    [],
  );

  const value = useMemo(
    () => ({ displayName, setDisplayName, myPosts, addPost }),
    [displayName, myPosts, addPost],
  );

  return <PostsContext.Provider value={value}>{children}</PostsContext.Provider>;
}

export function usePosts() {
  const context = useContext(PostsContext);
  if (!context) {
    throw new Error('usePosts must be used within PostsProvider');
  }
  return context;
}
