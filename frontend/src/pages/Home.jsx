import { Helmet } from "react-helmet-async";
import { usePosts } from "../hooks/usePosts";
import PostCard from "../components/PostCard";
import { PostListSkeleton } from "../components/PostCardSkeleton";

function Home() {
  const { data, isLoading, isError, error } = usePosts();

  if (isLoading) return <PostListSkeleton count={5} />;
  if (isError) return <p className="error-message">加载失败：{error?.message}</p>;

  return (
    <>
      <Helmet>
        <title>我的博客 - 首页</title>
        <meta name="description" content="欢迎来到我的个人博客，在这里分享技术文章和生活感悟。" />
        <meta property="og:title" content="我的博客 - 首页" />
        <meta property="og:description" content="欢迎来到我的个人博客，在这里分享技术文章和生活感悟。" />
        <meta property="og:type" content="website" />
      </Helmet>
      <div className="stack">
        {data?.length === 0 && <p>暂无文章，快来创建吧。</p>}
        {data?.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </>
  );
}

export default Home;


