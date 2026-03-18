// ── Player & Team ──────────────────────────────────────────

export interface Player {
  number: number;
  name?: string;
  isLibero?: boolean;
  isCaptain?: boolean;
  isActingCaptain?: boolean;
}

export interface Team {
  name: string;
  roster: Player[];
}

// ── Court positions (USAV standard) ───────────────────────
export type CourtPosition = 1 | 2 | 3 | 4 | 5 | 6;

// ── Lineup: maps positions I-VI to player numbers ────────
export type Lineup = Record<CourtPosition, number>;

// ── Events (append-only log) ──────────────────────────────

export type TeamSide = 'home' | 'away';

interface BaseEvent {
  id: string;
  timestamp: number;
  setIndex: number;
}

export interface PointEvent extends BaseEvent {
  type: 'point';
  scoringTeam: TeamSide;
  servingTeam: TeamSide;
  serverNumber: number;
  homeScore: number;
  awayScore: number;
}

export interface SubstitutionEvent extends BaseEvent {
  type: 'substitution';
  team: TeamSide;
  playerIn: number;
  playerOut: number;
  homeScore: number;
  awayScore: number;
  subNumber: number;
}

export interface TimeoutEvent extends BaseEvent {
  type: 'timeout';
  team: TeamSide;
  homeScore: number;
  awayScore: number;
  timeoutNumber: 1 | 2;
}

export interface LiberoReplacementEvent extends BaseEvent {
  type: 'liberoReplacement';
  team: TeamSide;
  liberoNumber: number;
  replacedPlayer: number;
  position: CourtPosition;
  isLiberoEntering: boolean;
  autoSwap?: boolean;
}

export type SanctionRecipient = 'player' | 'coach' | 'asstCoach' | 'trainer' | 'manager';

export interface SanctionEvent extends BaseEvent {
  type: 'sanction';
  team: TeamSide;
  playerNumber?: number;
  sanctionType: 'warning' | 'penalty' | 'expulsion' | 'disqualification' | 'delay-warning' | 'delay-penalty';
  sanctionRecipient?: SanctionRecipient;
  homeScore: number;
  awayScore: number;
}

export interface CorrectionEvent extends BaseEvent {
  type: 'correction';
  homeScore: number;
  awayScore: number;
  homeLineup: Lineup;
  awayLineup: Lineup;
  servingTeam: TeamSide;
}

export type MatchEvent =
  | PointEvent
  | SubstitutionEvent
  | TimeoutEvent
  | LiberoReplacementEvent
  | SanctionEvent
  | CorrectionEvent;

// ── Set ───────────────────────────────────────────────────

export interface SetData {
  homeLineup: Lineup | null;
  awayLineup: Lineup | null;
  firstServe: TeamSide | null;
  homeBenchSide: 'left' | 'right';
  startTime: number | null;
  endTime: number | null;
  sidesSwitchedAtScore: { home: number; away: number } | null;
}

// ── Match Metadata ───────────────────────────────────────

export interface MatchMetadata {
  competition: string;
  cityState: string;
  hall: string;
  matchNumber: string;
  level: string;
  division: 'Men' | 'Women' | 'CoEd' | '';
  category: 'Adult' | 'Junior' | '';
  poolPhase: string;
  court: string;
  scorer: string;
  referee: string;
  downRef: string;
}

// ── Match ─────────────────────────────────────────────────

export interface MatchConfig {
  bestOf: 3 | 5;
  pointsToWin: number;
  decidingSetPoints: number;
  maxSubsPerSet: number;
  maxTimeoutsPerSet: number;
}

export interface MatchState {
  id: string;
  createdAt: number;
  homeTeam: Team;
  awayTeam: Team;
  config: MatchConfig;
  sets: SetData[];
  events: MatchEvent[];
  currentSetIndex: number;
  matchComplete: boolean;
  metadata: MatchMetadata;
  liberoServingPositions: Record<string, { liberoNumber: number; replacedPlayer: number } | null>;
  remarks: string[];
  /** Timestamp when this match was successfully synced to Firestore (null if unsynced) */
  syncedAt?: number | null;
}

// ── Derived types ─────────────────────────────────────────

export interface Score {
  home: number;
  away: number;
}

export interface ServiceRound {
  servingTeam: TeamSide;
  serverNumber: number;
  startScore: Score;
  endScore: Score | null;
  pointsScored: number;
}

export interface RunningScoreEntry {
  point: number;
  serverNumber: number;
  team: TeamSide;
}

export interface RotationState {
  homeLineup: Lineup;
  awayLineup: Lineup;
  servingTeam: TeamSide;
  serverNumber: number;
}

export interface SubstitutionRecord {
  playerIn: number;
  playerOut: number;
  homeScore: number;
  awayScore: number;
  subNumber: number;
}

export interface TimeoutRecord {
  homeScore: number;
  awayScore: number;
  timeoutNumber: 1 | 2;
}

export interface SetSummary {
  setIndex: number;
  homeScore: number;
  awayScore: number;
  winner: TeamSide | null;
  homeServiceRounds: ServiceRound[];
  awayServiceRounds: ServiceRound[];
  homeRunningScore: RunningScoreEntry[];
  awayRunningScore: RunningScoreEntry[];
  homeSubstitutions: SubstitutionRecord[];
  awaySubstitutions: SubstitutionRecord[];
  homeTimeouts: TimeoutRecord[];
  awayTimeouts: TimeoutRecord[];
}
