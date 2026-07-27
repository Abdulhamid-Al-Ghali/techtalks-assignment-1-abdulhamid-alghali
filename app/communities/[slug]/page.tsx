import { communities } from "@/data/communities";
import { notFound } from "next/navigation";
import JoinButton from "@/components/JoinButton";

export default async function CommunityDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const community = communities.find((community) => community.slug === slug);

  if (!community) {
    notFound();
  }

  return (
    <main>
      <h1>{community.name}</h1>
      <p>{community.description}</p>
      <JoinButton />
    </main>
  );
}