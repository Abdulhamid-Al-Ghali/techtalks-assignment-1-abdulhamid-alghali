import Link from "next/dist/client/link";

type CommunityCardProps = {
  slug: string;
  name: string;
  description: string;
};

const CommunityCard = ({ slug, name, description }: CommunityCardProps) => {
  return (
    <Link href={`/communities/${slug}`}>
      <div className="border rounded-lg p-4 my-3 shadow">
        <h2 className="text-xl font-semibold">{name}</h2>
        <p>{description}</p>
      </div>
    </Link>
  );
};

export default CommunityCard;