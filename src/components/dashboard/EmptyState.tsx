interface EmptyStateProps {
  hasSearch: boolean;
}

export function EmptyState({ hasSearch }: EmptyStateProps) {
  return (
    <div className="text-center py-16">
      <div className="text-4xl mb-4 text-slate-600">
        {hasSearch ? '0' : '---'}
      </div>
      <p className="text-slate-400">
        {hasSearch
          ? 'No matches found for your search.'
          : 'No matches yet. Matches will appear here once recorded.'}
      </p>
    </div>
  );
}
