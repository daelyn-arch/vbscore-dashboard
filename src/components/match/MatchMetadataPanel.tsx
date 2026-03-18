import type { MatchMetadata } from '@/types/match';

interface MatchMetadataPanelProps {
  metadata: MatchMetadata;
}

export function MatchMetadataPanel({ metadata }: MatchMetadataPanelProps) {
  const fields = [
    { label: 'Competition', value: metadata.competition },
    { label: 'City/State', value: metadata.cityState },
    { label: 'Hall/Venue', value: metadata.hall },
    { label: 'Match #', value: metadata.matchNumber },
    { label: 'Level', value: metadata.level },
    { label: 'Division', value: metadata.division },
    { label: 'Category', value: metadata.category },
    { label: 'Pool/Phase', value: metadata.poolPhase },
    { label: 'Court', value: metadata.court },
    { label: 'Scorer', value: metadata.scorer },
    { label: 'Referee', value: metadata.referee },
    { label: 'Down Referee', value: metadata.downRef },
  ].filter((f) => f.value);

  if (fields.length === 0) return null;

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
      <h3 className="font-semibold text-slate-200 mb-3">Match Details</h3>
      <div className="grid grid-cols-2 gap-x-4 gap-y-2">
        {fields.map((field) => (
          <div key={field.label}>
            <span className="text-xs text-slate-500">{field.label}</span>
            <div className="text-sm text-slate-300">{field.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
