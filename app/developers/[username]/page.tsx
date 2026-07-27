import { developers } from "@/data/developers";
import { notFound } from "next/navigation";

export default async function DeveloperProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;

  const developer = developers.find((dev) => dev.username === username);

  if (!developer) {
    notFound();
  }

  return (
    <main>
      <h1>{developer.name}</h1>
      <p>Username: {developer.username}</p>
      <p>Role: {developer.role}</p>
      <p>{developer.bio}</p>
    </main>
  );
}