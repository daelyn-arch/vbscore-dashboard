import type { MatchCardData } from '@/utils/matchSummary';
import type { ViewMode } from '@/components/dashboard/ViewToggle';
import { EventCard } from '@/components/dashboard/EventCard';
import { EventListItem } from '@/components/dashboard/EventListItem';

interface EventListProps {
  matches: MatchCardData[];
  view: ViewMode;
}

function groupByEvent(matches: MatchCardData[]): { event: string; matches: MatchCardData[] }[] {
  const groups = new Map<string, MatchCardData[]>();

  for (const match of matches) {
    const key = match.competition || 'Uncategorized';
    const list = groups.get(key);
    if (list) list.push(match);
    else groups.set(key, [match]);
  }

  return Array.from(groups, ([event, matches]) => ({ event, matches }));
}

export function EventList({ matches, view }: EventListProps) {
  const groups = groupByEvent(matches);

  return (
    <div className="space-y-6">
      {groups.map(({ event, matches: groupMatches }) => (
        <div key={event}>
          <div className="flex items-center gap-3 mb-3">
            <h2 className="text-sm font-semibold text-slate-300">{event}</h2>
            <span className="text-xs text-slate-500">
              {groupMatches.length} match{groupMatches.length !== 1 ? 'es' : ''}
            </span>
          </div>

          {view === 'card' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {groupMatches.map((match) => (
                <EventCard key={match.id} match={match} />
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {groupMatches.map((match) => (
                <EventListItem key={match.id} match={match} />
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
