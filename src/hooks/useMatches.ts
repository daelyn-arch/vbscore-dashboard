import { useEffect, useState } from 'react';
import { subscribeToMatches } from '@/services/firestore';
import type { MatchState } from '@/types/match';
import { computeMatchCard, type MatchCardData } from '@/utils/matchSummary';

export function useMatches() {
  const [matches, setMatches] = useState<MatchCardData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToMatches(
      (data: MatchState[]) => {
        setMatches(data.map(computeMatchCard));
        setLoading(false);
        setError(null);
      },
      (err: Error) => {
        setError(err.message);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  return { matches, loading, error };
}
