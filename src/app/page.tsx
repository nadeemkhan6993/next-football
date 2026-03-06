import MatchCard from "@/components/MatchCard";
import StandingsTable from "@/components/StandingsTable";
import LeagueSidebar from "@/components/LeagueSidebar";
import { matches, standings, leagues, topScorers, newsHeadlines } from "@/lib/mock-data";
import Link from "next/link";

export default function Home() {
  const liveMatches = matches.filter((m) => m.status === "live");
  const todayMatches = matches.filter((m) => m.date === "2026-03-07");
  const recentMatches = matches.filter((m) => m.status === "finished").slice(0, 4);
  const premierLeagueStandings = standings.filter((s) => s.league === "Premier League");

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Live Matches Banner */}
      {liveMatches.length > 0 && (
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2.5 h-2.5 rounded-full bg-accent-live animate-pulse-live" />
            <h2 className="text-lg font-bold text-foreground">Live Now</h2>
            <span className="text-xs text-foreground-secondary bg-background-hover px-2 py-0.5 rounded-full">
              {liveMatches.length} matches
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {liveMatches.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Sidebar - Leagues */}
        <aside className="lg:col-span-3 order-2 lg:order-1">
          <LeagueSidebar leagues={leagues} />

          {/* News Section */}
          <div className="mt-6 bg-background-card rounded-xl border border-border-color overflow-hidden">
            <div className="px-4 py-3 border-b border-border-color">
              <h3 className="text-sm font-semibold text-foreground">Latest News</h3>
            </div>
            <div className="divide-y divide-border-color/50">
              {newsHeadlines.map((news) => (
                <div key={news.id} className="px-4 py-3 hover:bg-background-hover transition-colors cursor-pointer">
                  <p className="text-sm font-medium text-foreground leading-snug mb-1">{news.title}</p>
                  {news.summary && (
                    <p className="text-xs text-foreground-secondary leading-relaxed mb-1.5 line-clamp-2">{news.summary}</p>
                  )}
                  <div className="flex items-center gap-2 text-xs text-foreground-secondary">
                    <span>{news.category}</span>
                    <span>•</span>
                    <span>{news.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-6 order-1 lg:order-2">
          {/* Today Matches */}
          <section className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-foreground">Today&apos;s Matches</h2>
              <Link href="/matches" className="text-xs text-accent-primary hover:underline">
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {todayMatches.map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          </section>

          {/* Recent Results */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-foreground">Recent Results</h2>
              <Link href="/matches" className="text-xs text-accent-primary hover:underline">
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {recentMatches.map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          </section>
        </div>

        {/* Right Sidebar */}
        <aside className="lg:col-span-3 order-3">
          {/* Quick Standings */}
          <StandingsTable standings={premierLeagueStandings} league="Premier League" compact />

          {/* Top Scorers */}
          <div className="mt-6 bg-background-card rounded-xl border border-border-color overflow-hidden">
            <div className="px-4 py-3 border-b border-border-color flex items-center justify-between">
              <h3 className="text-sm font-semibold text-foreground">Top Scorers</h3>
              <Link href="/top-scorers" className="text-xs text-accent-primary hover:underline">
                View All
              </Link>
            </div>
            <div className="divide-y divide-border-color/50">
              {topScorers.slice(0, 5).map((player, index) => (
                <div
                  key={player.id}
                  className="flex items-center justify-between px-4 py-2.5 hover:bg-background-hover transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-bold w-5 ${index < 3 ? "text-accent-primary" : "text-foreground-secondary"}`}>
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-foreground">{player.name}</p>
                      <p className="text-xs text-foreground-secondary">{player.team}</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-accent-primary">{player.goals}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
