"use client";

import { useState } from "react";
import StandingsTable from "@/components/StandingsTable";
import LeagueSidebar from "@/components/LeagueSidebar";
import { standings, leagues } from "@/lib/mock-data";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function StandingsContent() {
  const searchParams = useSearchParams();
  const leagueParam = searchParams.get("league");
  const availableLeagues = [...new Set(standings.map((s) => s.league))];
  const [selectedLeague, setSelectedLeague] = useState(leagueParam || availableLeagues[0]);

  const leagueStandings = standings.filter((s) => s.league === selectedLeague);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-foreground mb-6">Standings</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar */}
        <aside className="lg:col-span-3">
          <LeagueSidebar leagues={leagues} activeLeague={selectedLeague} />
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-9">
          {/* League Tabs */}
          <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
            {availableLeagues.map((league) => (
              <button
                key={league}
                onClick={() => setSelectedLeague(league)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  selectedLeague === league
                    ? "bg-accent-primary text-background"
                    : "bg-background-card text-foreground-secondary border border-border-color hover:bg-background-hover"
                }`}
              >
                {league}
              </button>
            ))}
          </div>

          {/* Standings Table */}
          <StandingsTable standings={leagueStandings} league={selectedLeague} />

          {/* Legend */}
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-foreground-secondary">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-accent-primary" />
              <span>Champions League</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-accent-secondary" />
              <span>Europa League</span>
            </div>
            <div className="flex items-center gap-4 ml-auto">
              <div className="flex items-center gap-1">
                <span className="w-4 h-4 rounded-full bg-win text-background flex items-center justify-center text-[9px] font-bold">W</span>
                <span>Win</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-4 h-4 rounded-full bg-draw text-background flex items-center justify-center text-[9px] font-bold">D</span>
                <span>Draw</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-4 h-4 rounded-full bg-loss text-background flex items-center justify-center text-[9px] font-bold">L</span>
                <span>Loss</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function StandingsPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-6"><div className="animate-shimmer h-96 rounded-xl" /></div>}>
      <StandingsContent />
    </Suspense>
  );
}
