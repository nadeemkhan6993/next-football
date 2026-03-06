import Link from "next/link";
import { Match } from "@/lib/types";

export default function MatchCard({ match }: { match: Match }) {
  const isLive = match.status === "live";
  const isFinished = match.status === "finished";
  const isScheduled = match.status === "scheduled";

  return (
    <Link href={`/match/${match.id}`}>
      <div className="bg-background-card rounded-xl border border-border-color hover:border-accent-primary/30 hover:bg-background-hover transition-all p-4 animate-slide-up group">
        {/* League & Status Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-xs text-foreground-secondary">
            <span>{match.league.logo}</span>
            <span>{match.league.name}</span>
            {match.round && (
              <>
                <span className="text-border-color">•</span>
                <span>{match.round}</span>
              </>
            )}
          </div>
          {isLive && (
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-accent-live animate-pulse-live" />
              <span className="text-xs font-semibold text-accent-live">{match.minute}&apos;</span>
            </div>
          )}
          {isFinished && (
            <span className="text-xs font-medium text-foreground-secondary px-2 py-0.5 rounded bg-background-hover">FT</span>
          )}
          {isScheduled && (
            <span className="text-xs font-medium text-accent-primary">{match.time}</span>
          )}
        </div>

        {/* Teams */}
        <div className="space-y-2">
          {/* Home Team */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xl w-7 text-center">{match.homeTeam.logo}</span>
              <span className={`text-sm font-medium ${isFinished && match.homeTeam.score !== undefined && match.awayTeam.score !== undefined && match.homeTeam.score > match.awayTeam.score ? "text-foreground" : "text-foreground-secondary"}`}>
                {match.homeTeam.name}
              </span>
            </div>
            {match.homeTeam.score !== undefined && (
              <span className={`text-lg font-bold tabular-nums ${isLive ? "text-foreground" : match.homeTeam.score > (match.awayTeam.score ?? 0) ? "text-foreground" : "text-foreground-secondary"}`}>
                {match.homeTeam.score}
              </span>
            )}
          </div>

          {/* Away Team */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xl w-7 text-center">{match.awayTeam.logo}</span>
              <span className={`text-sm font-medium ${isFinished && match.awayTeam.score !== undefined && match.homeTeam.score !== undefined && match.awayTeam.score > match.homeTeam.score ? "text-foreground" : "text-foreground-secondary"}`}>
                {match.awayTeam.name}
              </span>
            </div>
            {match.awayTeam.score !== undefined && (
              <span className={`text-lg font-bold tabular-nums ${isLive ? "text-foreground" : match.awayTeam.score > (match.homeTeam.score ?? 0) ? "text-foreground" : "text-foreground-secondary"}`}>
                {match.awayTeam.score}
              </span>
            )}
          </div>
        </div>

        {/* Venue */}
        {match.venue && (
          <div className="mt-3 pt-2 border-t border-border-color">
            <p className="text-xs text-foreground-secondary">{match.venue}</p>
          </div>
        )}
      </div>
    </Link>
  );
}
