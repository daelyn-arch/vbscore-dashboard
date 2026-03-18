import { Link } from 'react-router-dom';
import type { MatchCardData } from '@/utils/matchSummary';

interface EventListItemProps {
  match: MatchCardData;
}

export function EventListItem({ match }: EventListItemProps) {
  const date = new Date(match.createdAt);
  const dateStr = date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
  const timeStr = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

  const homeWon = match.winner === 'home';
  const awayWon = match.winner === 'away';

  return (
    <Link
      to={`/match/${match.id}`}
      className="block px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg hover:border-slate-500 transition-colors"
    >
      <div className="flex items-center justify-between mb-1 sm:hidden">
        <span className="text-xs text-slate-500">{dateStr} {timeStr}</span>
        {match.matchComplete ? (
          <span className="px-2 py-0.5 text-xs rounded-full bg-green-900/50 text-green-400 border border-green-800">
            Final
          </span>
        ) : (
          <span className="px-2 py-0.5 text-xs rounded-full bg-yellow-900/50 text-yellow-400 border border-yellow-800">
            Live
          </span>
        )}
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 w-44 shrink-0">
          <span className="text-xs text-slate-500">{dateStr} {timeStr}</span>
          {match.matchComplete ? (
            <span className="px-2 py-0.5 text-xs rounded-full bg-green-900/50 text-green-400 border border-green-800">
              Final
            </span>
          ) : (
            <span className="px-2 py-0.5 text-xs rounded-full bg-yellow-900/50 text-yellow-400 border border-yellow-800">
              Live
            </span>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className={`font-medium truncate ${homeWon ? 'text-white' : 'text-slate-300'}`}>
              {match.homeTeamName}
            </span>
            <span className="text-slate-500">vs</span>
            <span className={`font-medium truncate ${awayWon ? 'text-white' : 'text-slate-300'}`}>
              {match.awayTeamName}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="flex gap-1.5">
            {match.setScores.map((score, i) => (
              <span key={i} className="text-xs text-slate-500">
                {score.home}-{score.away}
              </span>
            ))}
          </div>
          <span className="font-bold text-slate-200">
            {match.setsWon.home}-{match.setsWon.away}
          </span>
        </div>
      </div>
    </Link>
  );
}
