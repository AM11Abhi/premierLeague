"use client";
import MatchCard from "./MatchCard";
export default function ListCard({ data }) {
  return (
    <div className="mb-8">
              
              <div className="grid gap-4 mb-6">
                {data.map((match) => (
                  <MatchCard key={match.id} match={match} />
                ))}
              </div>
    </div>
    );
}