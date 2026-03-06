import Link from "next/link";
import { League } from "@/lib/types";

export default function LeagueSidebar({ leagues, activeLeague }: { leagues: League[]; activeLeague?: string }) {
  return (
    <div className="bg-background-card rounded-xl border border-border-color overflow-hidden">
      <div className="px-4 py-3 border-b border-border-color">
        <h3 className="text-sm font-semibold text-foreground">Leagues</h3>
      </div>
      <div className="py-1">
        {leagues.map((league) => (
          <Link
            key={league.id}
            href={`/standings?league=${encodeURIComponent(league.name)}`}
            className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-all hover:bg-background-hover ${
              activeLeague === league.name
                ? "bg-accent-primary/10 text-accent-primary border-l-2 border-accent-primary"
                : "text-foreground-secondary hover:text-foreground"
            }`}
          >
            <span className="text-base">{league.logo}</span>
            <div>
              <p className="font-medium">{league.name}</p>
              <p className="text-xs opacity-60">{league.country}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
