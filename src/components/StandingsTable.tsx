import Link from "next/link";
import { Standing } from "@/lib/types";

export default function StandingsTable({
  standings,
  league,
  compact = false,
}: {
  standings: Standing[];
  league: string;
  compact?: boolean;
}) {
  const rows = compact ? standings.slice(0, 5) : standings;

  return (
    <div className="bg-background-card rounded-xl border border-border-color overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border-color flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">{league}</h3>
        {compact && (
          <Link
            href={`/standings?league=${encodeURIComponent(league)}`}
            className="text-xs text-accent-primary hover:underline"
          >
            View All
          </Link>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border-color text-foreground-secondary text-xs">
              <th className="text-left py-2 px-3 w-8">#</th>
              <th className="text-left py-2 px-2">Team</th>
              <th className="text-center py-2 px-2 w-8">P</th>
              {!compact && (
                <>
                  <th className="text-center py-2 px-2 w-8">W</th>
                  <th className="text-center py-2 px-2 w-8">D</th>
                  <th className="text-center py-2 px-2 w-8">L</th>
                </>
              )}
              <th className="text-center py-2 px-2 w-10">GD</th>
              <th className="text-center py-2 px-2 w-10 font-semibold">Pts</th>
              {!compact && (
                <th className="text-center py-2 px-2 w-24">Form</th>
              )}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr
                key={row.team.id}
                className="border-b border-border-color/50 hover:bg-background-hover transition-colors"
              >
                <td className="py-2.5 px-3">
                  <span
                    className={`text-xs font-medium ${
                      index < 4
                        ? "text-accent-primary"
                        : index < 6
                        ? "text-accent-secondary"
                        : "text-foreground-secondary"
                    }`}
                  >
                    {row.position}
                  </span>
                </td>
                <td className="py-2.5 px-2">
                  <Link
                    href={`/team/${row.team.id}`}
                    className="flex items-center gap-2 hover:text-accent-primary transition-colors"
                  >
                    <span className="text-base">{row.team.logo}</span>
                    <span className="font-medium text-sm">{compact ? row.team.shortName : row.team.name}</span>
                  </Link>
                </td>
                <td className="text-center py-2.5 px-2 text-foreground-secondary">{row.played}</td>
                {!compact && (
                  <>
                    <td className="text-center py-2.5 px-2 text-foreground-secondary">{row.won}</td>
                    <td className="text-center py-2.5 px-2 text-foreground-secondary">{row.drawn}</td>
                    <td className="text-center py-2.5 px-2 text-foreground-secondary">{row.lost}</td>
                  </>
                )}
                <td className="text-center py-2.5 px-2">
                  <span className={row.goalDifference > 0 ? "text-win" : row.goalDifference < 0 ? "text-loss" : "text-foreground-secondary"}>
                    {row.goalDifference > 0 ? "+" : ""}{row.goalDifference}
                  </span>
                </td>
                <td className="text-center py-2.5 px-2 font-bold text-foreground">{row.points}</td>
                {!compact && (
                  <td className="py-2.5 px-2">
                    <div className="flex items-center justify-center gap-1">
                      {row.form.map((f, i) => (
                        <span
                          key={i}
                          className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-background ${
                            f === "W"
                              ? "bg-win"
                              : f === "D"
                              ? "bg-draw"
                              : "bg-loss"
                          }`}
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
