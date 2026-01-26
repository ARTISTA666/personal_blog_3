import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback } from "react";
import { fetchPost, fetchPosts } from "../api/client";

export const usePosts = (params = { limit: 20, offset: 0 }) =>
  useQuery({
    queryKey: ["posts", params],
    queryFn: () => fetchPosts(params),
  });

export const usePost = (id) =>
  useQuery({
    queryKey: ["post", id],
    queryFn: () => fetchPost(id),
    enabled: Boolean(id),
  });

/**
 * 预取单篇文章数据的 Hook
 * 用于鼠标悬停链接时提前加载，实现瞬间切换体验
 */
export const usePrefetchPost = () => {
  const queryClient = useQueryClient();

  const prefetchPost = useCallback(
    (id) => {
      if (!id) return;
      // 仅在缓存中没有数据时才预取
      queryClient.prefetchQuery({
        queryKey: ["post", id],
        queryFn: () => fetchPost(id),
        staleTime: 1000 * 60 * 5, // 5分钟内不重复预取
      });
    },
    [queryClient]
  );

  return prefetchPost;
};


