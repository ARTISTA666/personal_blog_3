/**
 * 文章详情骨架屏 - 用于文章内容加载时的占位
 */
function PostDetailSkeleton() {
  return (
    <article className="card skeleton-card">
      <div className="skeleton skeleton-meta" />
      <div className="skeleton skeleton-title large" />
      <div className="skeleton skeleton-text" />
      <div className="skeleton skeleton-content" />
      <div className="skeleton skeleton-content" />
      <div className="skeleton skeleton-content short" />
      <div className="skeleton skeleton-text short" style={{ marginTop: "1rem" }} />
    </article>
  );
}

export default PostDetailSkeleton;
