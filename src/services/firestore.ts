import {
  collection,
  doc,
  onSnapshot,
  getDoc,
  deleteDoc,
  query,
  orderBy,
  type Unsubscribe,
} from 'firebase/firestore';
import { db } from '@/config/firebase';
import type { MatchState } from '@/types/match';

export function subscribeToMatches(
  onData: (matches: MatchState[]) => void,
  onError: (error: Error) => void
): Unsubscribe {
  const q = query(collection(db, 'matches'), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const matches = snapshot.docs.map((d) => d.data() as MatchState);
      onData(matches);
    },
    onError
  );
}

export function subscribeToMatch(
  matchId: string,
  onData: (match: MatchState | null) => void,
  onError: (error: Error) => void
): Unsubscribe {
  const docRef = doc(db, 'matches', matchId);
  return onSnapshot(
    docRef,
    (snapshot) => {
      if (snapshot.exists()) {
        onData(snapshot.data() as MatchState);
      } else {
        onData(null);
      }
    },
    onError
  );
}

export async function getMatch(matchId: string): Promise<MatchState | null> {
  const docRef = doc(db, 'matches', matchId);
  const snap = await getDoc(docRef);
  if (!snap.exists()) return null;
  return snap.data() as MatchState;
}

export async function deleteMatch(matchId: string): Promise<void> {
  const docRef = doc(db, 'matches', matchId);
  await deleteDoc(docRef);
}
