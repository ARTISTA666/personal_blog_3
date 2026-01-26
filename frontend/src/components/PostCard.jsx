import { Link } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { fetchPost } from "../api/client";

function PostCard({ post }) {
  const queryClient = useQueryClient();

  // 鼠标悬停时预取文章详情数据
  const handleMouseEnter = () => {
    queryClient.prefetchQuery({
      queryKey: ["post", String(post.id)],
      queryFn: () => fetchPost(post.id),
      staleTime: 1000 * 60 * 5, // 5分钟内不重复预取
    });
  };

  return (
    <article className="card" onMouseEnter={handleMouseEnter}>
      <p className="meta">#{post.id}</p>
      <h2>
        <Link to={`/posts/${post.id}`}>{post.title}</Link>
      </h2>
      {post.excerpt && <p className="muted">{post.excerpt}</p>}
      <p className="muted">
        {post.published ? "已发布" : "草稿"} · 更新于{" "}
        {new Date(post.updated_at).toLocaleDateString()}
      </p>
    </article>
  );
}

export default PostCard;


