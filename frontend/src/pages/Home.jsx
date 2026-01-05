import { usePosts } from "../hooks/usePosts";
import PostCard from "../components/PostCard";

function Home() {
  const { data, isLoading, isError, error } = usePosts();

  if (isLoading) return <p>加载中...</p>;
  if (isError) return <p>加载失败：{error?.message}</p>;

  return (
    <div className="stack">
      {data?.length === 0 && <p>暂无文章，快来创建吧。</p>}
      {data?.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}

export default Home;


