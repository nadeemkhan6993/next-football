"use client";

import { useState } from "react";
import MatchCard from "@/components/MatchCard";
import { matches } from "@/lib/mock-data";

const dateFilters = [
  { label: "Yesterday", date: "2026-03-06" },
  { label: "Today", date: "2026-03-07" },
  { label: "Tomorrow", date: "2026-03-08" },
];

const statusFilters = ["all", "live", "scheduled", "finished"] as const;

export default function MatchesPage() {
  const [selectedDate, setSelectedDate] = useState("2026-03-07");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");

  const filteredMatches = matches.filter((m) => {
    const dateMatch = m.date === selectedDate;
    const statusMatch = selectedStatus === "all" || m.status === selectedStatus;
    return dateMatch && statusMatch;
  });

  // Group by league
  const groupedByLeague = filteredMatches.reduce(
    (acc, match) => {
      const key = match.league.name;
      if (!acc[key]) acc[key] = [];
      acc[key].push(match);
      return acc;
    },
    {} as Record<string, typeof matches>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-foreground mb-6">Matches</h1>

      {/* Date Filter */}
      <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-2">
        {dateFilters.map((df) => (
          <button
            key={df.date}
            onClick={() => setSelectedDate(df.date)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
              selectedDate === df.date
                ? "bg-accent-primary text-background"
                : "bg-background-card text-foreground-secondary border border-border-color hover:bg-background-hover"
            }`}
          >
            {df.label}
          </button>
        ))}
      </div>

      {/* Status Filter */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
        {statusFilters.map((sf) => (
          <button
            key={sf}
            onClick={() => setSelectedStatus(sf)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all capitalize ${
              selectedStatus === sf
                ? "bg-accent-secondary/20 text-accent-secondary border border-accent-secondary/30"
                : "bg-background-card text-foreground-secondary border border-border-color hover:bg-background-hover"
            }`}
          >
            {sf === "all" ? "All" : sf}
            {sf === "live" && (
              <span className="ml-1.5 w-1.5 h-1.5 rounded-full bg-accent-live inline-block animate-pulse-live" />
            )}
          </button>
        ))}
      </div>

      {/* Matches grouped by league */}
      {Object.keys(groupedByLeague).length === 0 ? (
        <div className="text-center py-16">
          <p className="text-foreground-secondary text-lg">No matches found</p>
          <p className="text-foreground-secondary/60 text-sm mt-1">Try selecting a different date or filter</p>
        </div>
      ) : (
        <div className="space-y-8">
          {Object.entries(groupedByLeague).map(([league, leagueMatches]) => (
            <section key={league}>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-base">{leagueMatches[0].league.logo}</span>
                <h2 className="text-sm font-semibold text-foreground">{league}</h2>
                <span className="text-xs text-foreground-secondary">
                  {leagueMatches[0].league.country}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {leagueMatches.map((match) => (
                  <MatchCard key={match.id} match={match} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
