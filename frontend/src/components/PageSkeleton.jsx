/**
 * 页面级骨架屏组件 - 用于路由懒加载时的占位
 */
function PageSkeleton() {
  return (
    <div className="skeleton-page">
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-text" />
      <div className="skeleton skeleton-text short" />
    </div>
  );
}

export default PageSkeleton;
