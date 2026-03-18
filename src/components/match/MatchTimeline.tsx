import { useState } from 'react';
import type { MatchEvent, MatchState, TeamSide } from '@/types/match';
import { getSetEvents } from '@/utils/derived';

interface MatchTimelineProps {
  match: MatchState;
}

function getEventDescription(event: MatchEvent, match: MatchState): string {
  const teamName = (side: TeamSide) =>
    side === 'home' ? match.homeTeam.name : match.awayTeam.name;

  switch (event.type) {
    case 'point':
      return `Point: ${teamName(event.scoringTeam)} (${event.homeScore}-${event.awayScore}) — served by #${event.serverNumber} (${teamName(event.servingTeam)})`;
    case 'substitution':
      return `Sub: ${teamName(event.team)} — #${event.playerIn} in for #${event.playerOut} (${event.homeScore}-${event.awayScore})`;
    case 'timeout':
      return `Timeout ${event.timeoutNumber}: ${teamName(event.team)} (${event.homeScore}-${event.awayScore})`;
    case 'liberoReplacement':
      return `Libero: ${teamName(event.team)} — #${event.liberoNumber} ${event.isLiberoEntering ? 'enters' : 'exits'} for #${event.replacedPlayer}`;
    case 'sanction':
      return `Sanction: ${event.sanctionType} — ${teamName(event.team)}${event.playerNumber ? ` #${event.playerNumber}` : ''}`;
    case 'correction':
      return `Score correction: ${event.homeScore}-${event.awayScore}`;
  }
}

function getEventColor(type: MatchEvent['type']): string {
  switch (type) {
    case 'point': return 'border-blue-600';
    case 'substitution': return 'border-green-600';
    case 'timeout': return 'border-yellow-600';
    case 'liberoReplacement': return 'border-purple-600';
    case 'sanction': return 'border-red-600';
    case 'correction': return 'border-orange-600';
  }
}

export function MatchTimeline({ match }: MatchTimelineProps) {
  const [activeSet, setActiveSet] = useState(0);

  const setEvents = getSetEvents(match.events, activeSet);

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
      <h3 className="font-semibold text-slate-200 mb-3">Event Timeline</h3>

      <div className="flex gap-2 mb-4">
        {Array.from({ length: match.currentSetIndex + 1 }, (_, i) => (
          <button
            key={i}
            onClick={() => setActiveSet(i)}
            className={`px-3 py-1 text-sm rounded transition-colors ${
              activeSet === i
                ? 'bg-blue-600 text-white'
                : 'bg-slate-700 text-slate-400 hover:text-slate-200'
            }`}
          >
            Set {i + 1}
          </button>
        ))}
      </div>

      {setEvents.length === 0 ? (
        <p className="text-slate-500 text-sm">No events in this set.</p>
      ) : (
        <div className="space-y-1 max-h-96 overflow-y-auto">
          {setEvents.map((event) => (
            <div
              key={event.id}
              className={`border-l-2 ${getEventColor(event.type)} pl-3 py-1 text-sm text-slate-300`}
            >
              {getEventDescription(event, match)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
