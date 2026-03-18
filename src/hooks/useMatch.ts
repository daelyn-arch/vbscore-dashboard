import { useEffect, useState } from 'react';
import { subscribeToMatch } from '@/services/firestore';
import type { MatchState } from '@/types/match';

export function useMatch(matchId: string | undefined) {
  const [match, setMatch] = useState<MatchState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!matchId) {
      setLoading(false);
      return;
    }

    const unsubscribe = subscribeToMatch(
      matchId,
      (data) => {
        setMatch(data);
        setLoading(false);
        setError(null);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [matchId]);

  return { match, loading, error };
}
