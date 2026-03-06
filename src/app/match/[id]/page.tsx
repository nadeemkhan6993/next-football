import { matches, matchDetails } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import Link from "next/link";

export function generateStaticParams() {
  return matches.map((m) => ({ id: String(m.id) }));
}

export default async function MatchDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const matchId = parseInt(id);
  const match = matches.find((m) => m.id === matchId);

  if (!match) notFound();

  const detail = matchDetails[matchId];
  const isLive = match.status === "live";
  const isFinished = match.status === "finished";

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-foreground-secondary mb-6">
        <Link href="/" className="hover:text-accent-primary">Home</Link>
        <span>/</span>
        <Link href="/matches" className="hover:text-accent-primary">Matches</Link>
        <span>/</span>
        <span className="text-foreground">{match.homeTeam.shortName} vs {match.awayTeam.shortName}</span>
      </div>

      {/* Match Header Card */}
      <div className="bg-background-card rounded-2xl border border-border-color p-6 mb-6">
        {/* League Info */}
        <div className="flex items-center justify-center gap-2 text-sm text-foreground-secondary mb-6">
          <span>{match.league.logo}</span>
          <span>{match.league.name}</span>
          {match.round && (
            <>
              <span className="text-border-color">•</span>
              <span>{match.round}</span>
            </>
          )}
        </div>

        {/* Score */}
        <div className="flex items-center justify-center gap-8 md:gap-16">
          {/* Home Team */}
          <div className="flex flex-col items-center gap-2">
            <Link href={`/team/${match.homeTeam.id}`} className="hover:scale-105 transition-transform">
              <span className="text-5xl">{match.homeTeam.logo}</span>
            </Link>
            <span className="text-sm font-semibold text-foreground text-center">{match.homeTeam.name}</span>
          </div>

          {/* Score / Time */}
          <div className="flex flex-col items-center">
            {(isLive || isFinished) ? (
              <>
                <div className="flex items-center gap-4">
                  <span className="text-4xl font-bold text-foreground tabular-nums">{match.homeTeam.score}</span>
                  <span className="text-2xl text-foreground-secondary">-</span>
                  <span className="text-4xl font-bold text-foreground tabular-nums">{match.awayTeam.score}</span>
                </div>
                {isLive && (
                  <div className="flex items-center gap-1.5 mt-2">
                    <span className="w-2 h-2 rounded-full bg-accent-live animate-pulse-live" />
                    <span className="text-sm font-semibold text-accent-live">{match.minute}&apos;</span>
                  </div>
                )}
                {isFinished && (
                  <span className="text-sm font-medium text-foreground-secondary mt-2 px-3 py-0.5 rounded bg-background-hover">
                    Full Time
                  </span>
                )}
              </>
            ) : (
              <div className="text-center">
                <p className="text-2xl font-bold text-accent-primary">{match.time}</p>
                <p className="text-xs text-foreground-secondary mt-1">{match.date}</p>
              </div>
            )}
          </div>

          {/* Away Team */}
          <div className="flex flex-col items-center gap-2">
            <Link href={`/team/${match.awayTeam.id}`} className="hover:scale-105 transition-transform">
              <span className="text-5xl">{match.awayTeam.logo}</span>
            </Link>
            <span className="text-sm font-semibold text-foreground text-center">{match.awayTeam.name}</span>
          </div>
        </div>

        {/* Venue */}
        {match.venue && (
          <p className="text-center text-xs text-foreground-secondary mt-4">{match.venue}</p>
        )}
      </div>

      {/* Detail Sections */}
      {detail && (
        <div className="space-y-6">
          {/* Match Events */}
          <div className="bg-background-card rounded-xl border border-border-color overflow-hidden">
            <div className="px-4 py-3 border-b border-border-color">
              <h2 className="text-sm font-semibold text-foreground">Match Events</h2>
            </div>
            <div className="divide-y divide-border-color/50">
              {detail.events.map((event, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-4 px-4 py-3 ${
                    event.team === "home" ? "" : "flex-row-reverse text-right"
                  }`}
                >
                  <span className="text-xs font-mono text-foreground-secondary w-8 text-center shrink-0">
                    {event.minute}&apos;
                  </span>
                  <div className="shrink-0">
                    {event.type === "goal" && <span className="text-lg">⚽</span>}
                    {event.type === "yellow_card" && <span className="text-lg">🟨</span>}
                    {event.type === "red_card" && <span className="text-lg">🟥</span>}
                    {event.type === "substitution" && <span className="text-lg">🔄</span>}
                    {event.type === "var" && <span className="text-lg">📺</span>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{event.player}</p>
                    {event.assist && (
                      <p className="text-xs text-foreground-secondary">Assist: {event.assist}</p>
                    )}
                    {event.detail && (
                      <p className="text-xs text-foreground-secondary">{event.detail}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Match Stats */}
          <div className="bg-background-card rounded-xl border border-border-color overflow-hidden">
            <div className="px-4 py-3 border-b border-border-color">
              <h2 className="text-sm font-semibold text-foreground">Statistics</h2>
            </div>
            <div className="p-4 space-y-4">
              {([
                ["Possession", detail.stats.possession, "%"],
                ["Shots", detail.stats.shots, ""],
                ["Shots on Target", detail.stats.shotsOnTarget, ""],
                ["Corners", detail.stats.corners, ""],
                ["Fouls", detail.stats.fouls, ""],
                ["Passes", detail.stats.passes, ""],
                ["Pass Accuracy", detail.stats.passAccuracy, "%"],
              ] as const).map(([label, values, suffix]) => {
                const total = values[0] + values[1];
                const homePercent = total > 0 ? (values[0] / total) * 100 : 50;
                return (
                  <div key={label}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="font-medium text-foreground tabular-nums">
                        {values[0]}{suffix}
                      </span>
                      <span className="text-foreground-secondary text-xs">{label}</span>
                      <span className="font-medium text-foreground tabular-nums">
                        {values[1]}{suffix}
                      </span>
                    </div>
                    <div className="flex gap-1 h-1.5">
                      <div
                        className="rounded-full bg-accent-primary transition-all"
                        style={{ width: `${homePercent}%` }}
                      />
                      <div
                        className="rounded-full bg-accent-secondary transition-all"
                        style={{ width: `${100 - homePercent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Lineups */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Home Lineup */}
            <div className="bg-background-card rounded-xl border border-border-color overflow-hidden">
              <div className="px-4 py-3 border-b border-border-color flex items-center gap-2">
                <span className="text-base">{match.homeTeam.logo}</span>
                <h2 className="text-sm font-semibold text-foreground">{match.homeTeam.shortName} Lineup</h2>
              </div>
              <div className="divide-y divide-border-color/50">
                {detail.lineups.home.map((player) => (
                  <div key={player.number} className="flex items-center justify-between px-4 py-2 hover:bg-background-hover transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-foreground-secondary w-6">{player.number}</span>
                      <span className="text-sm font-medium text-foreground">{player.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-foreground-secondary">{player.position}</span>
                      {player.rating && (
                        <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${
                          player.rating >= 8 ? "bg-win/20 text-win" :
                          player.rating >= 7 ? "bg-accent-primary/20 text-accent-primary" :
                          player.rating >= 6 ? "bg-draw/20 text-draw" :
                          "bg-loss/20 text-loss"
                        }`}>
                          {player.rating}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Away Lineup */}
            <div className="bg-background-card rounded-xl border border-border-color overflow-hidden">
              <div className="px-4 py-3 border-b border-border-color flex items-center gap-2">
                <span className="text-base">{match.awayTeam.logo}</span>
                <h2 className="text-sm font-semibold text-foreground">{match.awayTeam.shortName} Lineup</h2>
              </div>
              <div className="divide-y divide-border-color/50">
                {detail.lineups.away.map((player) => (
                  <div key={player.number} className="flex items-center justify-between px-4 py-2 hover:bg-background-hover transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-foreground-secondary w-6">{player.number}</span>
                      <span className="text-sm font-medium text-foreground">{player.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-foreground-secondary">{player.position}</span>
                      {player.rating && (
                        <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${
                          player.rating >= 8 ? "bg-win/20 text-win" :
                          player.rating >= 7 ? "bg-accent-primary/20 text-accent-primary" :
                          player.rating >= 6 ? "bg-draw/20 text-draw" :
                          "bg-loss/20 text-loss"
                        }`}>
                          {player.rating}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* No detail available */}
      {!detail && (
        <div className="bg-background-card rounded-xl border border-border-color p-8 text-center">
          <p className="text-foreground-secondary">Match details will be available once the match starts.</p>
        </div>
      )}
    </div>
  );
}
