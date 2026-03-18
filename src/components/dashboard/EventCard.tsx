import { Link } from 'react-router-dom';
import type { MatchCardData } from '@/utils/matchSummary';

interface EventCardProps {
  match: MatchCardData;
}

export function EventCard({ match }: EventCardProps) {
  const date = new Date(match.createdAt);
  const dateStr = date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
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
      className="block bg-slate-800 border border-slate-700 rounded-lg p-4 hover:border-slate-500 transition-colors"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-slate-500">{dateStr} {timeStr}</span>
        {match.matchComplete ? (
          <span className="px-2 py-0.5 text-xs rounded-full bg-green-900/50 text-green-400 border border-green-800">
            Final
          </span>
        ) : (
          <span className="px-2 py-0.5 text-xs rounded-full bg-yellow-900/50 text-yellow-400 border border-yellow-800">
            In Progress
          </span>
        )}
      </div>

      <div className="space-y-2 mb-3">
        <div className="flex items-center justify-between">
          <span className={`font-semibold ${homeWon ? 'text-white' : 'text-slate-300'}`}>
            {match.homeTeamName}
          </span>
          <span className={`text-lg font-bold ${homeWon ? 'text-white' : 'text-slate-400'}`}>
            {match.setsWon.home}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className={`font-semibold ${awayWon ? 'text-white' : 'text-slate-300'}`}>
            {match.awayTeamName}
          </span>
          <span className={`text-lg font-bold ${awayWon ? 'text-white' : 'text-slate-400'}`}>
            {match.setsWon.away}
          </span>
        </div>
      </div>

      <div className="flex gap-2 mb-2">
        {match.setScores.map((score, i) => (
          <span
            key={i}
            className="px-2 py-0.5 text-xs rounded bg-slate-700 text-slate-300"
          >
            {score.home}-{score.away}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>Total: {match.totalPoints.home}-{match.totalPoints.away}</span>
        {match.competition && <span>{match.competition}</span>}
      </div>
    </Link>
  );
}
