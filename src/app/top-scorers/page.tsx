import { topScorers } from "@/lib/mock-data";

export default function TopScorersPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-foreground mb-6">Top Scorers</h1>

      <div className="bg-background-card rounded-xl border border-border-color overflow-hidden">
        {/* Header */}
        <div className="px-4 py-3 border-b border-border-color">
          <h2 className="text-sm font-semibold text-foreground">Premier League - Top Scorers 2025/26</h2>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border-color text-foreground-secondary text-xs">
                <th className="text-left py-3 px-4 w-8">#</th>
                <th className="text-left py-3 px-4">Player</th>
                <th className="text-left py-3 px-4">Team</th>
                <th className="text-left py-3 px-4 hidden sm:table-cell">Nationality</th>
                <th className="text-center py-3 px-4 w-12">Apps</th>
                <th className="text-center py-3 px-4 w-12">Goals</th>
                <th className="text-center py-3 px-4 w-12">Assists</th>
                <th className="text-center py-3 px-4 w-20 hidden sm:table-cell">G+A</th>
              </tr>
            </thead>
            <tbody>
              {topScorers.map((player, index) => (
                <tr
                  key={player.id}
                  className="border-b border-border-color/50 hover:bg-background-hover transition-colors"
                >
                  <td className="py-3 px-4">
                    <span
                      className={`text-sm font-bold ${
                        index === 0
                          ? "text-accent-warning"
                          : index === 1
                          ? "text-foreground-secondary"
                          : index === 2
                          ? "text-accent-tertiary"
                          : "text-foreground-secondary"
                      }`}
                    >
                      {index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : index + 1}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-medium text-foreground">{player.name}</span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span>{player.teamLogo}</span>
                      <span className="text-foreground-secondary">{player.team}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-foreground-secondary hidden sm:table-cell">
                    {player.nationality}
                  </td>
                  <td className="text-center py-3 px-4 text-foreground-secondary">
                    {player.appearances}
                  </td>
                  <td className="text-center py-3 px-4">
                    <span className="font-bold text-accent-primary text-base">{player.goals}</span>
                  </td>
                  <td className="text-center py-3 px-4">
                    <span className="font-medium text-accent-secondary">{player.assists}</span>
                  </td>
                  <td className="text-center py-3 px-4 hidden sm:table-cell">
                    <span className="font-bold text-foreground bg-background-hover px-2 py-0.5 rounded">
                      {player.goals + player.assists}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stats Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        <div className="bg-background-card rounded-xl border border-border-color p-4 text-center">
          <div className="text-3xl mb-2">🥇</div>
          <p className="text-sm font-medium text-foreground">{topScorers[0].name}</p>
          <p className="text-xs text-foreground-secondary mt-1">{topScorers[0].team}</p>
          <div className="mt-3 flex items-center justify-center gap-4">
            <div>
              <p className="text-2xl font-bold text-accent-primary">{topScorers[0].goals}</p>
              <p className="text-xs text-foreground-secondary">Goals</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-accent-secondary">{topScorers[0].assists}</p>
              <p className="text-xs text-foreground-secondary">Assists</p>
            </div>
          </div>
        </div>

        <div className="bg-background-card rounded-xl border border-border-color p-4 text-center">
          <p className="text-xs text-foreground-secondary mb-2">Most G+A</p>
          {(() => {
            const best = [...topScorers].sort((a, b) => (b.goals + b.assists) - (a.goals + a.assists))[0];
            return (
              <>
                <p className="text-sm font-medium text-foreground">{best.name}</p>
                <p className="text-3xl font-bold text-accent-primary mt-2">{best.goals + best.assists}</p>
                <p className="text-xs text-foreground-secondary mt-1">Goals + Assists</p>
              </>
            );
          })()}
        </div>

        <div className="bg-background-card rounded-xl border border-border-color p-4 text-center">
          <p className="text-xs text-foreground-secondary mb-2">Best Goals/Game</p>
          {(() => {
            const best = [...topScorers].sort((a, b) => (b.goals / b.appearances) - (a.goals / a.appearances))[0];
            return (
              <>
                <p className="text-sm font-medium text-foreground">{best.name}</p>
                <p className="text-3xl font-bold text-accent-primary mt-2">{(best.goals / best.appearances).toFixed(2)}</p>
                <p className="text-xs text-foreground-secondary mt-1">Goals per Game</p>
              </>
            );
          })()}
        </div>
      </div>
    </div>
  );
}
