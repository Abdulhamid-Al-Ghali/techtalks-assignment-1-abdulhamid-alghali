import { posts } from "@/data/posts";
import { notFound } from "next/navigation";

export default async function DeveloperPostPage({
  params,
}: {
  params: Promise<{ username: string; postId: string }>;
}) {
  const { username, postId } = await params;

  const post = posts.find(
    (post) => post.username === username && post.id.toString() === postId
  );

  if (!post) {
    notFound();
  }

  return (
    <main>
      <h1>{post.title}</h1>
      <p>Post ID: {post.id}</p>
      <p>Author: {post.username}</p>
    </main>
  );
}