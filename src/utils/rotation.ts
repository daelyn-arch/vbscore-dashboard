import type { CourtPosition, Lineup } from '@/types/match';

/**
 * Rotate a lineup one position clockwise through the court positions.
 * USAV rotation: I→VI→V→IV→III→II→I
 * Each player moves to the next lower position number, wrapping 1→6.
 */
export function rotateLineup(lineup: Lineup): Lineup {
  return {
    1: lineup[2],
    2: lineup[3],
    3: lineup[4],
    4: lineup[5],
    5: lineup[6],
    6: lineup[1],
  } as Lineup;
}

/** Get the server (player in position I) */
export function getServer(lineup: Lineup): number {
  return lineup[1];
}

/**
 * Apply a substitution to a lineup: replace playerOut with playerIn
 */
export function applySubstitution(lineup: Lineup, playerOut: number, playerIn: number): Lineup {
  const newLineup = { ...lineup };
  for (let pos = 1; pos <= 6; pos++) {
    if (newLineup[pos as CourtPosition] === playerOut) {
      newLineup[pos as CourtPosition] = playerIn;
      break;
    }
  }
  return newLineup;
}
