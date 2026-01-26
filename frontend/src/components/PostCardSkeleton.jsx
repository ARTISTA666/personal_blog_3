/**
 * 文章卡片骨架屏 - 用于列表加载时的占位
 */
function PostCardSkeleton() {
  return (
    <article className="card skeleton-card">
      <div className="skeleton skeleton-meta" />
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-text" />
      <div className="skeleton skeleton-text short" />
    </article>
  );
}

/**
 * 文章列表骨架屏 - 显示多个卡片骨架
 */
export function PostListSkeleton({ count = 3 }) {
  return (
    <div className="stack">
      {Array.from({ length: count }, (_, i) => (
        <PostCardSkeleton key={i} />
      ))}
    </div>
  );
}

export default PostCardSkeleton;
