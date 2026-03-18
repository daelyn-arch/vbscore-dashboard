import type { MatchState, Score, TeamSide } from '@/types/match';
import { getSetsWon, getSetScore } from '@/utils/derived';
import { getMatchWinner } from '@/utils/scoring';

interface MatchHeaderProps {
  match: MatchState;
}

export function MatchHeader({ match }: MatchHeaderProps) {
  const setsWon = getSetsWon(match);
  const winner = match.matchComplete ? getMatchWinner(setsWon, match.config) : null;

  const date = new Date(match.createdAt);
  const dateStr = date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
  const timeStr = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

  const setScores: Score[] = [];
  for (let i = 0; i <= match.currentSetIndex; i++) {
    setScores.push(getSetScore(match.events, i));
  }

  const teamClass = (side: TeamSide) =>
    winner === side ? 'text-white' : 'text-slate-300';

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
      <div className="text-center mb-1">
        <span className="text-sm text-slate-500">{dateStr} at {timeStr}</span>
      </div>

      {match.matchComplete ? (
        <div className="text-center mb-4">
          <span className="px-2 py-0.5 text-xs rounded-full bg-green-900/50 text-green-400 border border-green-800">
            Final
          </span>
        </div>
      ) : (
        <div className="text-center mb-4">
          <span className="px-2 py-0.5 text-xs rounded-full bg-yellow-900/50 text-yellow-400 border border-yellow-800">
            In Progress — Set {match.currentSetIndex + 1}
          </span>
        </div>
      )}

      <div className="flex items-center justify-center gap-8">
        <div className="text-right flex-1">
          <div className={`text-xl font-bold ${teamClass('home')}`}>
            {match.homeTeam.name}
          </div>
          <div className="text-sm text-slate-500">Home</div>
        </div>

        <div className="text-center">
          <div className="text-3xl font-bold text-white">
            {setsWon.home} - {setsWon.away}
          </div>
          <div className="flex gap-2 mt-2 justify-center">
            {setScores.map((score, i) => (
              <span key={i} className="px-2 py-0.5 text-xs rounded bg-slate-700 text-slate-300">
                {score.home}-{score.away}
              </span>
            ))}
          </div>
        </div>

        <div className="text-left flex-1">
          <div className={`text-xl font-bold ${teamClass('away')}`}>
            {match.awayTeam.name}
          </div>
          <div className="text-sm text-slate-500">Away</div>
        </div>
      </div>
    </div>
  );
}
