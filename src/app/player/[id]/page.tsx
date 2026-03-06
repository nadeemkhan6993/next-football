import { players, matches } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import Link from "next/link";
import MatchCard from "@/components/MatchCard";

export function generateStaticParams() {
  return players.map((p) => ({ id: String(p.id) }));
}

export default async function PlayerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const playerId = parseInt(id);
  const player = players.find((p) => p.id === playerId);

  if (!player) notFound();

  const teamMatches = matches
    .filter(
      (m) =>
        m.homeTeam.id === player.team.id || m.awayTeam.id === player.team.id
    )
    .slice(0, 5);

  const totalGoals = player.career.reduce((sum, c) => sum + c.goals, 0);
  const totalAssists = player.career.reduce((sum, c) => sum + c.assists, 0);
  const totalApps = player.career.reduce((sum, c) => sum + c.appearances, 0);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-foreground-secondary mb-6">
        <Link href="/" className="hover:text-accent-primary">
          Home
        </Link>
        <span>/</span>
        <Link href="/players" className="hover:text-accent-primary">
          Players
        </Link>
        <span>/</span>
        <span className="text-foreground">{player.name}</span>
      </div>

      {/* Player Header */}
      <div className="bg-background-secondary rounded-2xl border border-border-color p-6 mb-6">
        <div className="flex flex-col md:flex-row items-start gap-6">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 flex items-center justify-center text-5xl border border-border-color">
            {player.photo}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <span className="text-sm text-foreground-secondary">
                #{player.number}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-accent-primary/15 text-accent-primary font-medium">
                {player.position}
              </span>
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-1">
              {player.fullName}
            </h1>
            <Link
              href={`/team/${player.team.id}`}
              className="inline-flex items-center gap-2 text-foreground-secondary hover:text-accent-primary transition-colors"
            >
              <span className="text-xl">{player.team.logo}</span>
              <span>{player.team.name}</span>
            </Link>
            <div className="mt-3 text-sm font-semibold text-accent-primary">
              {player.marketValue}
            </div>
          </div>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
          {[
            { label: "Nationality", value: player.nationality },
            { label: "Age", value: player.age },
            { label: "Height", value: player.height },
            { label: "Weight", value: player.weight },
            { label: "Foot", value: player.foot },
            {
              label: "DOB",
              value: new Date(player.dateOfBirth).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric",
              }),
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-background rounded-xl p-3 border border-border-color"
            >
              <div className="text-xs text-foreground-secondary">
                {stat.label}
              </div>
              <div className="text-sm font-semibold text-foreground mt-0.5">
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Current Season Stats */}
          <section className="bg-background-secondary rounded-2xl border border-border-color p-5">
            <h2 className="text-base font-bold text-foreground mb-4">
              Current Season Stats
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {player.seasonStats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-background rounded-xl p-3 border border-border-color text-center"
                >
                  <div className="text-lg font-bold text-accent-primary">
                    {stat.value}
                  </div>
                  <div className="text-xs text-foreground-secondary mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Career History */}
          <section className="bg-background-secondary rounded-2xl border border-border-color p-5">
            <h2 className="text-base font-bold text-foreground mb-4">
              Career History
            </h2>

            {/* Career summary */}
            <div className="grid grid-cols-3 gap-3 mb-5">
              {[
                { label: "Total Goals", value: totalGoals },
                { label: "Total Assists", value: totalAssists },
                { label: "Total Apps", value: totalApps },
              ].map((s) => (
                <div
                  key={s.label}
                  className="bg-background rounded-xl p-3 border border-border-color text-center"
                >
                  <div className="text-xl font-bold text-accent-secondary">
                    {s.value}
                  </div>
                  <div className="text-xs text-foreground-secondary mt-1">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-foreground-secondary border-b border-border-color">
                    <th className="text-left py-2 px-3 font-medium">Season</th>
                    <th className="text-left py-2 px-3 font-medium">Club</th>
                    <th className="text-left py-2 px-3 font-medium">League</th>
                    <th className="text-center py-2 px-3 font-medium">Apps</th>
                    <th className="text-center py-2 px-3 font-medium">G</th>
                    <th className="text-center py-2 px-3 font-medium">A</th>
                  </tr>
                </thead>
                <tbody>
                  {player.career.map((entry, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-border-color/50 hover:bg-background-hover transition-colors"
                    >
                      <td className="py-2.5 px-3 text-foreground font-medium">
                        {entry.season}
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="flex items-center gap-2">
                          <span>{entry.teamLogo}</span>
                          <span className="text-foreground">{entry.team}</span>
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-foreground-secondary">
                        {entry.league}
                      </td>
                      <td className="py-2.5 px-3 text-center text-foreground">
                        {entry.appearances}
                      </td>
                      <td className="py-2.5 px-3 text-center font-semibold text-accent-primary">
                        {entry.goals}
                      </td>
                      <td className="py-2.5 px-3 text-center font-semibold text-accent-secondary">
                        {entry.assists}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Team Matches */}
          <section className="bg-background-secondary rounded-2xl border border-border-color p-5">
            <h2 className="text-base font-bold text-foreground mb-4">
              Team Matches
            </h2>
            {teamMatches.length > 0 ? (
              <div className="space-y-2">
                {teamMatches.map((match) => (
                  <MatchCard key={match.id} match={match} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-foreground-secondary">
                No matches found
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
