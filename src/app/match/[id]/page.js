import { fetchData } from "../../../utils/api";
import MatchDetailCard from "../../../components/MatchDetailCard";

export default async function MatchPage({ params }) {
  const { id } = await params;
  const data = await fetchData(`/matches/${id}`);
  const match = data; // <-- this is correct
  // Add a check if match is undefined
  if (!match) return <p>Match not found.</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Match Details</h1>
      <MatchDetailCard match={match} />
    </div>
  );
}
