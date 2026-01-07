import MatchCard from "../components/MatchCard";
import { fetchData } from "../utils/api";

export default async function Home() {
  const data = await fetchData("/competitions/PL/matches?status=SCHEDULED");
  const PastData = await fetchData("/competitions/PL/matches?status=FINISHED ");
  const LiveData = await fetchData("/competitions/PL/matches?status=IN_PLAY ");
  const matches = data.matches.slice(0,5);
  const allFinishedMatches = PastData.matches || [];
  const pastMatches = allFinishedMatches.slice(allFinishedMatches.length-4, allFinishedMatches.length).reverse();
  const liveMatches = LiveData.matches || [];

  return (
    <div>
      <h1 className="text-5xl font-bold mb-6 text-center">Premier League Tracker</h1>
      {liveMatches.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-white-600 ml-3 ">Live Matches</h2>
          <div className="grid gap-4 mb-6">
            {liveMatches.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </div>
      )}
      {pastMatches.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-white-600 ml-3">Last 4 Matches</h2>
          <div className="grid gap-4 mb-6">
            {pastMatches.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </div>
      )}
      <h1 className="text-2xl font-bold mb-4 ml-3">Upcoming Premier League Matches</h1>
      <div className="grid gap-4">
        {matches.map((match) => (
          <MatchCard key={match.id} match={match} />
        ))}
      </div>
    </div>
  );
}
