export interface League {
  id: number;
  name: string;
  country: string;
  logo: string;
  flag?: string;
}

export interface Team {
  id: number;
  name: string;
  shortName: string;
  logo: string;
  country: string;
  founded: number;
  venue: string;
  league: string;
}

export interface Match {
  id: number;
  homeTeam: TeamInMatch;
  awayTeam: TeamInMatch;
  date: string;
  time: string;
  status: "scheduled" | "live" | "finished" | "postponed";
  minute?: number;
  league: LeagueInfo;
  round?: string;
  venue?: string;
}

export interface TeamInMatch {
  id: number;
  name: string;
  shortName: string;
  logo: string;
  score?: number;
}

export interface LeagueInfo {
  id: number;
  name: string;
  country: string;
  logo: string;
}

export interface Standing {
  position: number;
  team: {
    id: number;
    name: string;
    shortName: string;
    logo: string;
  };
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  form: string[];
  league: string;
}

export interface MatchEvent {
  minute: number;
  type: "goal" | "yellow_card" | "red_card" | "substitution" | "var";
  team: "home" | "away";
  player: string;
  assist?: string;
  detail?: string;
}

export interface MatchDetail extends Match {
  events: MatchEvent[];
  stats: MatchStats;
  lineups: {
    home: LineupPlayer[];
    away: LineupPlayer[];
  };
}

export interface MatchStats {
  possession: [number, number];
  shots: [number, number];
  shotsOnTarget: [number, number];
  corners: [number, number];
  fouls: [number, number];
  yellowCards: [number, number];
  redCards: [number, number];
  passes: [number, number];
  passAccuracy: [number, number];
}

export interface LineupPlayer {
  number: number;
  name: string;
  position: string;
  rating?: number;
}

export interface PlayerStats {
  id: number;
  name: string;
  team: string;
  teamLogo: string;
  goals: number;
  assists: number;
  appearances: number;
  nationality: string;
}

export interface PlayerDetail {
  id: number;
  name: string;
  fullName: string;
  nationality: string;
  dateOfBirth: string;
  age: number;
  height: string;
  weight: string;
  position: string;
  foot: "Left" | "Right" | "Both";
  number: number;
  team: {
    id: number;
    name: string;
    logo: string;
  };
  photo: string;
  career: CareerEntry[];
  seasonStats: SeasonStat[];
  marketValue: string;
}

export interface CareerEntry {
  season: string;
  team: string;
  teamLogo: string;
  league: string;
  appearances: number;
  goals: number;
  assists: number;
}

export interface SeasonStat {
  label: string;
  value: number | string;
}

export interface NewsArticle {
  id: number;
  title: string;
  summary: string;
  category: string;
  time: string;
  image?: string;
  league?: string;
}
