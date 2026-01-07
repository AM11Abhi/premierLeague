"use client";

export default function StandingTable({ standings }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-200">
        <thead className="bg-blue-700 text-white">
          <tr>
            <th className="px-4 py-2">Pos</th>
            <th className="px-4 py-2">Team</th>
            <th className="px-4 py-2">P</th>
            <th className="px-4 py-2">W</th>
            <th className="px-4 py-2">D</th>
            <th className="px-4 py-2">L</th>
            <th className="px-4 py-2">GD</th>
            <th className="px-4 py-2">Pts</th>
          </tr>
        </thead>
        <tbody>
          {standings.map((team) => (
            <tr key={team.team.id} className="text-center border-t">
              <td className="px-4 py-2">{team.position}</td>
              <td className="px-4 py-2">{team.team.name}</td>
              <td className="px-4 py-2">{team.playedGames}</td>
              <td className="px-4 py-2">{team.won}</td>
              <td className="px-4 py-2">{team.draw}</td>
              <td className="px-4 py-2">{team.lost}</td>
              <td className="px-4 py-2">{team.goalDifference}</td>
              <td className="px-4 py-2">{team.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
