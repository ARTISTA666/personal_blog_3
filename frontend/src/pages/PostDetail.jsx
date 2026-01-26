import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { usePost } from "../hooks/usePosts";
import PostDetailSkeleton from "../components/PostDetailSkeleton";

function PostDetail() {
  const { id } = useParams();
  const { data, isLoading, isError, error } = usePost(id);

  if (isLoading) return <PostDetailSkeleton />;
  if (isError) return <p className="error-message">加载失败：{error?.message}</p>;
  if (!data) return <p>未找到文章。</p>;

  // 截取摘要用于 meta description
  const description = data.excerpt || data.content?.slice(0, 150) + "...";

  return (
    <>
      <Helmet>
        <title>{data.title} - 我的博客</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={data.title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="article" />
        <meta property="article:published_time" content={data.created_at} />
        <meta property="article:modified_time" content={data.updated_at} />
      </Helmet>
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
    </>
  );
}

export default PostDetail;


