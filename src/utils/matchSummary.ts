import type { MatchState, TeamSide, Score } from '@/types/match';
import { getSetScore, getSetsWon } from '@/utils/derived';
import { getMatchWinner } from '@/utils/scoring';

export interface MatchCardData {
  id: string;
  createdAt: number;
  homeTeamName: string;
  awayTeamName: string;
  setsWon: { home: number; away: number };
  setScores: Score[];
  totalPoints: { home: number; away: number };
  winner: TeamSide | null;
  matchComplete: boolean;
  competition: string;
  cityState: string;
  hall: string;
}

export function computeMatchCard(state: MatchState): MatchCardData {
  const setsWon = getSetsWon(state);
  const winner = state.matchComplete ? getMatchWinner(setsWon, state.config) : null;

  const setScores: Score[] = [];
  let totalHome = 0;
  let totalAway = 0;

  for (let i = 0; i <= state.currentSetIndex; i++) {
    const score = getSetScore(state.events, i);
    setScores.push(score);
    totalHome += score.home;
    totalAway += score.away;
  }

  return {
    id: state.id,
    createdAt: state.createdAt,
    homeTeamName: state.homeTeam.name,
    awayTeamName: state.awayTeam.name,
    setsWon,
    setScores,
    totalPoints: { home: totalHome, away: totalAway },
    winner,
    matchComplete: state.matchComplete,
    competition: state.metadata.competition,
    cityState: state.metadata.cityState,
    hall: state.metadata.hall,
  };
}
