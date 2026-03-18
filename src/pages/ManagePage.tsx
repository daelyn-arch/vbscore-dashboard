import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMatches } from '@/hooks/useMatches';
import { useAuth } from '@/hooks/useAuth';
import { deleteMatch } from '@/services/firestore';

export function ManagePage() {
  const navigate = useNavigate();
  const { matches, loading, error } = useMatches();
  const { isAdmin } = useAuth();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [confirmText, setConfirmText] = useState('');
  const [deletedIds, setDeletedIds] = useState<Set<string>>(new Set());

  const handleDelete = async (matchId: string) => {
    setConfirmId(null);
    setDeletingId(matchId);
    setDeletedIds((prev) => new Set(prev).add(matchId));
    try {
      await deleteMatch(matchId);
    } catch {
      // Revert optimistic hide on failure
      setDeletedIds((prev) => {
        const next = new Set(prev);
        next.delete(matchId);
        return next;
      });
    } finally {
      setDeletingId(null);
    }
  };

  const visibleMatches = matches.filter((m) => !deletedIds.has(m.id));

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="text-slate-400">Loading matches...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="text-red-400">Error: {error}</div>
      </div>
    );
  }

  // Group by competition
  const groups = new Map<string, typeof matches>();
  for (const match of visibleMatches) {
    const key = match.competition || 'Uncategorized';
    const list = groups.get(key);
    if (list) list.push(match);
    else groups.set(key, [match]);
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate('/')}
          className="text-sm text-slate-400 hover:text-slate-200 transition-colors"
        >
          &larr; Back to Dashboard
        </button>
        <h1 className="text-lg font-semibold text-slate-200">Manage Matches</h1>
      </div>

      <div className="mb-4 text-sm text-slate-500">
        {visibleMatches.length} match{visibleMatches.length !== 1 ? 'es' : ''}
      </div>

      <div className="space-y-6">
        {Array.from(groups, ([event, groupMatches]) => (
          <div key={event}>
            <div className="flex items-center gap-3 mb-3">
              <h2 className="text-sm font-semibold text-slate-300">{event}</h2>
              <span className="text-xs text-slate-500">
                {groupMatches.length} match{groupMatches.length !== 1 ? 'es' : ''}
              </span>
            </div>

            <div className="space-y-2">
              {groupMatches.map((match) => {
                const date = new Date(match.createdAt);
                const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                const isConfirming = confirmId === match.id;
                const isDeleting = deletingId === match.id;

                return (
                  <div
                    key={match.id}
                    className="flex items-center gap-4 px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg"
                  >
                    <span className="text-xs text-slate-500 w-16 shrink-0">{dateStr}</span>

                    <div className="flex-1 min-w-0">
                      <span className="font-medium text-slate-300">
                        {match.homeTeamName} vs {match.awayTeamName}
                      </span>
                    </div>

                    <span className="text-sm font-bold text-slate-200 shrink-0">
                      {match.setsWon.home}-{match.setsWon.away}
                    </span>

                    {match.matchComplete ? (
                      <span className="px-2 py-0.5 text-xs rounded-full bg-green-900/50 text-green-400 border border-green-800 shrink-0">
                        Final
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 text-xs rounded-full bg-yellow-900/50 text-yellow-400 border border-yellow-800 shrink-0">
                        In Progress
                      </span>
                    )}

                    {isAdmin && (
                      isConfirming ? (
                        <div className="flex items-center gap-2 shrink-0">
                          <input
                            autoFocus
                            type="text"
                            placeholder="Type DELETE"
                            value={confirmText}
                            onChange={(e) => setConfirmText(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && confirmText === 'DELETE') handleDelete(match.id);
                              if (e.key === 'Escape') { setConfirmId(null); setConfirmText(''); }
                            }}
                            className="w-24 px-2 py-1 text-xs bg-slate-900 border border-red-700 text-red-300 rounded outline-none focus:border-red-500 placeholder:text-slate-600"
                          />
                          <button
                            onClick={() => handleDelete(match.id)}
                            disabled={confirmText !== 'DELETE'}
                            className="px-2 py-1 text-xs bg-red-600 hover:bg-red-500 disabled:bg-slate-700 disabled:text-slate-500 text-white rounded transition-colors"
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => { setConfirmId(null); setConfirmText(''); }}
                            className="px-2 py-1 text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 rounded transition-colors"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => { setConfirmId(match.id); setConfirmText(''); }}
                          disabled={isDeleting}
                          className="px-3 py-1 text-xs bg-red-900/50 border border-red-700 text-red-300 hover:bg-red-800/50 disabled:opacity-50 rounded transition-colors shrink-0"
                        >
                          {isDeleting ? 'Deleting...' : 'Delete'}
                        </button>
                      )
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
