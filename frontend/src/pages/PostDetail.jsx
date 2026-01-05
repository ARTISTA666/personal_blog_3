import { useParams } from "react-router-dom";
import { usePost } from "../hooks/usePosts";

function PostDetail() {
  const { id } = useParams();
  const { data, isLoading, isError, error } = usePost(id);

  if (isLoading) return <p>加载中...</p>;
  if (isError) return <p>加载失败：{error?.message}</p>;
  if (!data) return <p>未找到文章。</p>;

  return (
    <article className="card">
      <p className="meta">#{data.id}</p>
      <h1>{data.title}</h1>
      {data.excerpt && <p className="muted">{data.excerpt}</p>}
      <div className="content" dangerouslySetInnerHTML={{ __html: data.content }} />
      <p className="muted">
        更新于 {new Date(data.updated_at).toLocaleString()} · 状态：{" "}
        {data.published ? "已发布" : "草稿"}
      </p>
    </article>
  );
}

export default PostDetail;


