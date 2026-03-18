import type { SetSummary } from '@/types/match';

interface SetDetailProps {
  summary: SetSummary;
  homeTeamName: string;
  awayTeamName: string;
}

export function SetDetail({ summary, homeTeamName, awayTeamName }: SetDetailProps) {
  const homeWon = summary.winner === 'home';
  const awayWon = summary.winner === 'away';

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-slate-200">Set {summary.setIndex + 1}</h3>
        <span className="text-lg font-bold text-slate-100">
          {summary.homeScore} - {summary.awayScore}
        </span>
        {summary.winner && (
          <span className="text-xs text-green-400">
            {summary.winner === 'home' ? homeTeamName : awayTeamName} won
          </span>
        )}
      </div>

      {/* Running Score Grid */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <div className={`text-sm font-medium mb-2 ${homeWon ? 'text-white' : 'text-slate-400'}`}>
            {homeTeamName}
          </div>
          <div className="flex flex-wrap gap-1">
            {summary.homeRunningScore.map((entry, i) => (
              <span
                key={i}
                className="w-7 h-7 flex items-center justify-center text-xs rounded bg-slate-700 text-slate-300"
                title={`Server #${entry.serverNumber}`}
              >
                {entry.point}
              </span>
            ))}
          </div>
        </div>
        <div>
          <div className={`text-sm font-medium mb-2 ${awayWon ? 'text-white' : 'text-slate-400'}`}>
            {awayTeamName}
          </div>
          <div className="flex flex-wrap gap-1">
            {summary.awayRunningScore.map((entry, i) => (
              <span
                key={i}
                className="w-7 h-7 flex items-center justify-center text-xs rounded bg-slate-700 text-slate-300"
                title={`Server #${entry.serverNumber}`}
              >
                {entry.point}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Substitutions */}
      {(summary.homeSubstitutions.length > 0 || summary.awaySubstitutions.length > 0) && (
        <div className="grid grid-cols-2 gap-4 mb-3">
          <div>
            <div className="text-xs text-slate-500 mb-1">Subs ({summary.homeSubstitutions.length})</div>
            {summary.homeSubstitutions.map((sub, i) => (
              <div key={i} className="text-xs text-slate-400">
                #{sub.playerIn} in / #{sub.playerOut} out ({sub.homeScore}-{sub.awayScore})
              </div>
            ))}
          </div>
          <div>
            <div className="text-xs text-slate-500 mb-1">Subs ({summary.awaySubstitutions.length})</div>
            {summary.awaySubstitutions.map((sub, i) => (
              <div key={i} className="text-xs text-slate-400">
                #{sub.playerIn} in / #{sub.playerOut} out ({sub.homeScore}-{sub.awayScore})
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Timeouts */}
      {(summary.homeTimeouts.length > 0 || summary.awayTimeouts.length > 0) && (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-xs text-slate-500 mb-1">Timeouts ({summary.homeTimeouts.length})</div>
            {summary.homeTimeouts.map((to, i) => (
              <div key={i} className="text-xs text-slate-400">
                TO {to.timeoutNumber} at {to.homeScore}-{to.awayScore}
              </div>
            ))}
          </div>
          <div>
            <div className="text-xs text-slate-500 mb-1">Timeouts ({summary.awayTimeouts.length})</div>
            {summary.awayTimeouts.map((to, i) => (
              <div key={i} className="text-xs text-slate-400">
                TO {to.timeoutNumber} at {to.homeScore}-{to.awayScore}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
