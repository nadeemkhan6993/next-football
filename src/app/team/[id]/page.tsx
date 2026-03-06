import { teams, matches, standings } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import Link from "next/link";
import MatchCard from "@/components/MatchCard";

export function generateStaticParams() {
  return teams.map((t) => ({ id: String(t.id) }));
}

export default async function TeamPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const teamId = parseInt(id);
  const team = teams.find((t) => t.id === teamId);

  if (!team) notFound();

  const teamMatches = matches.filter(
    (m) => m.homeTeam.id === teamId || m.awayTeam.id === teamId
  );
  const teamStanding = standings.find((s) => s.team.id === teamId);

  const recentResults = teamMatches.filter((m) => m.status === "finished");
  const upcomingMatches = teamMatches.filter((m) => m.status === "scheduled" || m.status === "live");

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-foreground-secondary mb-6">
        <Link href="/" className="hover:text-accent-primary">Home</Link>
        <span>/</span>
        <span className="text-foreground">{team.name}</span>
      </div>

      {/* Team Header */}
      <div className="bg-background-card rounded-2xl border border-border-color p-6 mb-6">
        <div className="flex items-center gap-4">
          <span className="text-6xl">{team.logo}</span>
          <div>
            <h1 className="text-2xl font-bold text-foreground">{team.name}</h1>
            <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-foreground-secondary">
              <span>{team.country}</span>
              <span className="text-border-color">•</span>
              <span>Founded {team.founded}</span>
              <span className="text-border-color">•</span>
              <span>{team.venue}</span>
            </div>
            <div className="mt-2">
              <span className="text-xs bg-accent-primary/15 text-accent-primary px-2 py-0.5 rounded">{team.league}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left - Stats & Position */}
        <div className="lg:col-span-1 space-y-6">
          {/* League Position */}
          {teamStanding && (
            <div className="bg-background-card rounded-xl border border-border-color p-4">
              <h3 className="text-sm font-semibold text-foreground mb-4">League Position</h3>
              <div className="text-center mb-4">
                <span className="text-5xl font-bold text-accent-primary">{teamStanding.position}</span>
                <p className="text-xs text-foreground-secondary mt-1">{teamStanding.league}</p>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-background-hover rounded-lg p-2">
                  <p className="text-lg font-bold text-foreground">{teamStanding.points}</p>
                  <p className="text-xs text-foreground-secondary">Points</p>
                </div>
                <div className="bg-background-hover rounded-lg p-2">
                  <p className="text-lg font-bold text-foreground">{teamStanding.played}</p>
                  <p className="text-xs text-foreground-secondary">Played</p>
                </div>
                <div className="bg-background-hover rounded-lg p-2">
                  <p className={`text-lg font-bold ${teamStanding.goalDifference > 0 ? "text-win" : "text-loss"}`}>
                    {teamStanding.goalDifference > 0 ? "+" : ""}{teamStanding.goalDifference}
                  </p>
                  <p className="text-xs text-foreground-secondary">GD</p>
                </div>
              </div>

              {/* W/D/L */}
              <div className="grid grid-cols-3 gap-3 mt-3 text-center">
                <div className="bg-win/10 rounded-lg p-2">
                  <p className="text-lg font-bold text-win">{teamStanding.won}</p>
                  <p className="text-xs text-foreground-secondary">Won</p>
                </div>
                <div className="bg-draw/10 rounded-lg p-2">
                  <p className="text-lg font-bold text-draw">{teamStanding.drawn}</p>
                  <p className="text-xs text-foreground-secondary">Drawn</p>
                </div>
                <div className="bg-loss/10 rounded-lg p-2">
                  <p className="text-lg font-bold text-loss">{teamStanding.lost}</p>
                  <p className="text-xs text-foreground-secondary">Lost</p>
                </div>
              </div>

              {/* Form */}
              <div className="mt-4">
                <p className="text-xs text-foreground-secondary mb-2">Recent Form</p>
                <div className="flex items-center gap-1.5">
                  {teamStanding.form.map((f, i) => (
                    <span
                      key={i}
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-background ${
                        f === "W" ? "bg-win" : f === "D" ? "bg-draw" : "bg-loss"
                      }`}
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Goals */}
          {teamStanding && (
            <div className="bg-background-card rounded-xl border border-border-color p-4">
              <h3 className="text-sm font-semibold text-foreground mb-3">Goals</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-foreground-secondary">Scored</span>
                    <span className="font-bold text-win">{teamStanding.goalsFor}</span>
                  </div>
                  <div className="h-1.5 bg-background-hover rounded-full overflow-hidden">
                    <div className="h-full bg-win rounded-full" style={{ width: `${Math.min((teamStanding.goalsFor / 80) * 100, 100)}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-foreground-secondary">Conceded</span>
                    <span className="font-bold text-loss">{teamStanding.goalsAgainst}</span>
                  </div>
                  <div className="h-1.5 bg-background-hover rounded-full overflow-hidden">
                    <div className="h-full bg-loss rounded-full" style={{ width: `${Math.min((teamStanding.goalsAgainst / 80) * 100, 100)}%` }} />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right - Matches */}
        <div className="lg:col-span-2 space-y-6">
          {/* Upcoming */}
          {upcomingMatches.length > 0 && (
            <section>
              <h3 className="text-sm font-semibold text-foreground mb-3">Upcoming Matches</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {upcomingMatches.map((match) => (
                  <MatchCard key={match.id} match={match} />
                ))}
              </div>
            </section>
          )}

          {/* Results */}
          {recentResults.length > 0 && (
            <section>
              <h3 className="text-sm font-semibold text-foreground mb-3">Recent Results</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {recentResults.map((match) => (
                  <MatchCard key={match.id} match={match} />
                ))}
              </div>
            </section>
          )}

          {teamMatches.length === 0 && (
            <div className="bg-background-card rounded-xl border border-border-color p-8 text-center">
              <p className="text-foreground-secondary">No matches available for this team.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
