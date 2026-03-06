"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Filter, ChevronDown } from "lucide-react";
import { players } from "@/lib/mock-data";

const positions = ["All", "Striker", "Right Winger", "Left Winger", "Attacking Midfield", "Defensive Midfield", "Forward"];
const leagues = ["All", "Premier League", "La Liga", "Serie A", "Bundesliga", "Ligue 1"];

export default function PlayersPage() {
  const [query, setQuery] = useState("");
  const [posFilter, setPosFilter] = useState("All");
  const [leagueFilter, setLeagueFilter] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    return players.filter((p) => {
      const matchesQuery =
        query === "" ||
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.fullName.toLowerCase().includes(query.toLowerCase()) ||
        p.nationality.toLowerCase().includes(query.toLowerCase()) ||
        p.team.name.toLowerCase().includes(query.toLowerCase());
      const matchesPos = posFilter === "All" || p.position === posFilter;

      // Determine league from the teams data
      const teamLeague = p.career[0]?.league || "";
      const matchesLeague = leagueFilter === "All" || teamLeague === leagueFilter;

      return matchesQuery && matchesPos && matchesLeague;
    });
  }, [query, posFilter, leagueFilter]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-foreground-secondary mb-6">
        <Link href="/" className="hover:text-accent-primary">Home</Link>
        <span>/</span>
        <span className="text-foreground">Players</span>
      </div>

      <h1 className="text-2xl font-bold text-foreground mb-6">Players</h1>

      {/* Search & Filters */}
      <div className="bg-background-secondary rounded-2xl border border-border-color p-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground-secondary" />
            <input
              type="text"
              placeholder="Search players by name, team, or nationality..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-background border border-border-color text-foreground text-sm placeholder:text-foreground-secondary/60 focus:outline-none focus:border-accent-primary transition-colors"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${
              showFilters
                ? "bg-accent-primary/15 border-accent-primary text-accent-primary"
                : "bg-background border-border-color text-foreground-secondary hover:text-foreground"
            }`}
          >
            <Filter size={16} />
            Filters
            <ChevronDown size={14} className={`transition-transform ${showFilters ? "rotate-180" : ""}`} />
          </button>
        </div>

        {showFilters && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 pt-4 border-t border-border-color">
            <div>
              <label className="text-xs text-foreground-secondary mb-1.5 block">Position</label>
              <select
                value={posFilter}
                onChange={(e) => setPosFilter(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-background border border-border-color text-foreground text-sm focus:outline-none focus:border-accent-primary"
              >
                {positions.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-foreground-secondary mb-1.5 block">League</label>
              <select
                value={leagueFilter}
                onChange={(e) => setLeagueFilter(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-background border border-border-color text-foreground text-sm focus:outline-none focus:border-accent-primary"
              >
                {leagues.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Results count */}
      <p className="text-xs text-foreground-secondary mb-4">
        {filtered.length} player{filtered.length !== 1 ? "s" : ""} found
      </p>

      {/* Player Cards Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((player) => (
            <Link
              key={player.id}
              href={`/player/${player.id}`}
              className="group bg-background-secondary rounded-2xl border border-border-color p-4 hover:border-accent-primary/50 transition-all hover:-translate-y-0.5"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 flex items-center justify-center text-2xl border border-border-color group-hover:scale-105 transition-transform">
                  {player.photo}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-foreground-secondary">#{player.number}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-accent-primary/15 text-accent-primary font-medium">
                      {player.position}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-foreground mt-0.5 truncate group-hover:text-accent-primary transition-colors">
                    {player.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-foreground-secondary mt-0.5">
                    <span>{player.team.logo}</span>
                    <span>{player.team.name}</span>
                  </div>
                </div>
              </div>

              {/* Player quick stats */}
              <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-border-color/50">
                {player.seasonStats.slice(0, 3).map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-sm font-bold text-accent-primary">{stat.value}</div>
                    <div className="text-[10px] text-foreground-secondary">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between mt-3 pt-2 border-t border-border-color/50">
                <span className="text-xs text-foreground-secondary">{player.nationality}</span>
                <span className="text-xs font-semibold text-accent-primary">{player.marketValue}</span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="text-4xl mb-3">🔍</div>
          <p className="text-foreground-secondary">No players found matching your search</p>
        </div>
      )}
    </div>
  );
}
