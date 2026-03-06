"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, Calendar, Trophy, TrendingUp, Search, Menu, X, Users } from "lucide-react";
import { useState, useRef, useEffect, useMemo } from "react";
import { players, teams } from "@/lib/mock-data";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/matches", label: "Matches", icon: Calendar },
  { href: "/standings", label: "Standings", icon: Trophy },
  { href: "/top-scorers", label: "Top Scorers", icon: TrendingUp },
  { href: "/players", label: "Players", icon: Users },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return { players: [], teams: [] };
    const q = searchQuery.toLowerCase();
    return {
      players: players.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.nationality.toLowerCase().includes(q) ||
          p.team.name.toLowerCase().includes(q)
      ).slice(0, 5),
      teams: teams.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.shortName.toLowerCase().includes(q)
      ).slice(0, 5),
    };
  }, [searchQuery]);

  const handleResultClick = (href: string) => {
    setSearchOpen(false);
    setSearchQuery("");
    router.push(href);
  };

  return (
    <>
      {/* Desktop header */}
      <header className="sticky top-0 z-50 bg-background-secondary/80 backdrop-blur-xl border-b border-border-color">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center text-lg font-bold text-background transition-transform group-hover:scale-105">
              ⚽
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
              NextFootball
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? "bg-accent-primary/15 text-accent-primary"
                      : "text-foreground-secondary hover:text-foreground hover:bg-background-hover"
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Search + Mobile toggle */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-foreground-secondary hover:text-foreground bg-background-hover/50 hover:bg-background-hover transition-all text-sm"
            >
              <Search size={16} />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden sm:inline text-[10px] px-1.5 py-0.5 rounded bg-background border border-border-color text-foreground-secondary ml-1">
                ⌘K
              </kbd>
            </button>
            <button
              className="md:hidden p-2 rounded-lg text-foreground-secondary hover:text-foreground hover:bg-background-hover transition-all"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <nav className="md:hidden border-t border-border-color bg-background-secondary animate-slide-up">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-6 py-3 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-accent-primary/10 text-accent-primary border-l-2 border-accent-primary"
                      : "text-foreground-secondary hover:text-foreground hover:bg-background-hover"
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}
      </header>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background-secondary/90 backdrop-blur-xl border-t border-border-color">
        <div className="flex items-center justify-around py-2">
          {navItems.slice(0, 4).map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg text-xs transition-all ${
                  isActive
                    ? "text-accent-primary"
                    : "text-foreground-secondary"
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => { setSearchOpen(false); setSearchQuery(""); }}
          />
          <div className="relative w-full max-w-lg mx-4 bg-background-secondary rounded-2xl border border-border-color shadow-2xl animate-slide-up overflow-hidden">
            <div className="flex items-center gap-3 px-4 py-3 border-b border-border-color">
              <Search size={18} className="text-foreground-secondary shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search players, teams..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent text-foreground text-sm placeholder:text-foreground-secondary/60 focus:outline-none"
              />
              <button
                onClick={() => { setSearchOpen(false); setSearchQuery(""); }}
                className="text-xs px-2 py-1 rounded bg-background border border-border-color text-foreground-secondary"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[50vh] overflow-y-auto p-2">
              {!searchQuery.trim() ? (
                <div className="text-center py-8 text-sm text-foreground-secondary">
                  Type to search players and teams
                </div>
              ) : (
                <>
                  {searchResults.players.length > 0 && (
                    <div className="mb-2">
                      <div className="text-xs font-medium text-foreground-secondary px-3 py-1.5">Players</div>
                      {searchResults.players.map((p) => (
                        <button
                          key={p.id}
                          onClick={() => handleResultClick(`/player/${p.id}`)}
                          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-background-hover transition-colors text-left"
                        >
                          <span className="text-xl">{p.photo}</span>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-foreground truncate">{p.name}</div>
                            <div className="text-xs text-foreground-secondary">{p.team.logo} {p.team.name} · {p.position}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {searchResults.teams.length > 0 && (
                    <div className="mb-2">
                      <div className="text-xs font-medium text-foreground-secondary px-3 py-1.5">Teams</div>
                      {searchResults.teams.map((t) => (
                        <button
                          key={t.id}
                          onClick={() => handleResultClick(`/team/${t.id}`)}
                          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-background-hover transition-colors text-left"
                        >
                          <span className="text-xl">{t.logo}</span>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-foreground truncate">{t.name}</div>
                            <div className="text-xs text-foreground-secondary">{t.league} · {t.country}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {searchResults.players.length === 0 && searchResults.teams.length === 0 && (
                    <div className="text-center py-8">
                      <div className="text-2xl mb-2">🔍</div>
                      <p className="text-sm text-foreground-secondary">No results found</p>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
