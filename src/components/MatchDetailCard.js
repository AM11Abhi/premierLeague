"use client";

export default function MatchDetailCard({ match }) {
  if (!match) return <p>Match data not available.</p>;

  return (
    <div className="border p-6 rounded shadow-md max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-2">
        {match.homeTeam?.name ?? "N/A"} vs {match.awayTeam?.name ?? "N/A"}
      </h2>
      <p className="text-gray-600 mb-2">
        Date & Time: {match.utcDate ? new Date(match.utcDate).toLocaleString() : "TBD"}
      </p>
      <p className="text-gray-800 font-semibold">
        Score: {match.score?.fullTime?.home ?? "-"} - {match.score?.fullTime?.away ?? "-"}
      </p>
    </div>
  );
}
