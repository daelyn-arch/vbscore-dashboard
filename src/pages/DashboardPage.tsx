import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMatches } from '@/hooks/useMatches';
import { SearchBar } from '@/components/dashboard/SearchBar';
import { ViewToggle, type ViewMode } from '@/components/dashboard/ViewToggle';
import { EventList } from '@/components/dashboard/EventList';
import { EmptyState } from '@/components/dashboard/EmptyState';

export function DashboardPage() {
  const navigate = useNavigate();
  const { matches, loading, error } = useMatches();
  const [search, setSearch] = useState('');
  const [view, setView] = useState<ViewMode>(() => {
    return (localStorage.getItem('dashboard-view') as ViewMode) ?? 'list';
  });

  const handleViewChange = (v: ViewMode) => {
    setView(v);
    localStorage.setItem('dashboard-view', v);
  };

  const handleSearch = useCallback((q: string) => {
    setSearch(q);
  }, []);

  const filtered = search
    ? matches.filter((m) => {
        const q = search.toLowerCase();
        return (
          m.homeTeamName.toLowerCase().includes(q) ||
          m.awayTeamName.toLowerCase().includes(q) ||
          m.competition.toLowerCase().includes(q) ||
          m.cityState.toLowerCase().includes(q)
        );
      })
    : matches;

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

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1">
          <SearchBar onSearch={handleSearch} />
        </div>
        <ViewToggle view={view} onChange={handleViewChange} />
      </div>

      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-slate-500">
          {filtered.length} match{filtered.length !== 1 ? 'es' : ''}
        </span>
        <button
          onClick={() => navigate('/manage')}
          className="px-3 py-1.5 text-sm bg-slate-800 border border-slate-700 text-slate-300 hover:border-slate-500 rounded-lg transition-colors"
        >
          Manage
        </button>
      </div>

      {filtered.length === 0 ? (
        <EmptyState hasSearch={search.length > 0} />
      ) : (
        <EventList matches={filtered} view={view} />
      )}
    </div>
  );
}
