export type ViewMode = 'card' | 'list';

interface ViewToggleProps {
  view: ViewMode;
  onChange: (view: ViewMode) => void;
}

export function ViewToggle({ view, onChange }: ViewToggleProps) {
  return (
    <div className="flex bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
      <button
        onClick={() => onChange('list')}
        className={`px-3 py-1.5 text-sm font-medium transition-colors ${
          view === 'list'
            ? 'bg-blue-600 text-white'
            : 'text-slate-400 hover:text-slate-200'
        }`}
      >
        List
      </button>
      <button
        onClick={() => onChange('card')}
        className={`px-3 py-1.5 text-sm font-medium transition-colors ${
          view === 'card'
            ? 'bg-blue-600 text-white'
            : 'text-slate-400 hover:text-slate-200'
        }`}
      >
        Cards
      </button>
    </div>
  );
}
