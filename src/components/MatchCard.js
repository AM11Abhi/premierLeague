"use client";
import Link from "next/link";

export default function MatchCard({ match }) {
  return (
    <Link href={`/match/${match.id}`}>
      <div className="border p-4 rounded hover:bg-gray-100 cursor-pointer shadow-sm">
        <p className="font-bold text-lg">
          {match.homeTeam.name} vs {match.awayTeam.name}
        </p>
        <p className="text-gray-600">
          {new Date(match.utcDate).toLocaleString()}
        </p>
        {match.status === "FINISHED" && (
          <p className="text-sm mt-1 text-gray-700">
            Score: {match.score?.fullTime?.home ?? "-"} - {match.score?.fullTime?.away ?? "-"}
          </p>
        )}
      </div>
    </Link>
  );
}
