import { useQuery } from "@tanstack/react-query";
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


