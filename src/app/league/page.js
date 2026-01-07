import { fetchData } from "../../utils/api";
import StandingTable from "../../components/StandingTable";

export default async function LeaguePage() {
  const data = await fetchData("/competitions/PL/standings");
  const standings = data.standings[0].table; // Premier League table

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Premier League Standings</h1>
      <StandingTable standings={standings} />
    </div>
  );
}
