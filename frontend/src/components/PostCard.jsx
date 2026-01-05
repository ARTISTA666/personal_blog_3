import { Link } from "react-router-dom";

function PostCard({ post }) {
  return (
    <article className="card">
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


