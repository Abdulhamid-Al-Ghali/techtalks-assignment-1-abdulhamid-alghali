import Link from "next/dist/client/link";

type DeveloperCardProps = {
  username: string;
  name: string;
  role: string;
};

const DeveloperCard = ({ username, name, role }: DeveloperCardProps) => {
  return (
    <Link href={`/developers/${username}`} className="block">
      <div className="border rounded-lg p-4 my-3 shadow">
        <h2 className="text-xl font-semibold">{name}</h2>
        <p>{role}</p>
      </div>
    </Link>
  );
};

export default DeveloperCard;