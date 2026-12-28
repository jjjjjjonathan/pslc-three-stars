export interface MatchList {
  result: Result[];
  size: number;
}

export interface Result {
  id: number;
  homeTeam: HomeTeam;
  awayTeam: AwayTeam;
  liveStatus: string;
  dateTimeUTC: number;
  round: string;
  roundOrder: number;
  matchNumber: number;
  competition: Competition;
  facility: Facility;
  showEvents: boolean;
  allowDetail: boolean;
}

export interface HomeTeam {
  id: number;
  name: string;
  picture: string;
  place: string;
  parent: Parent;
}

export interface Parent {
  id: number;
  name: string;
  picture: string;
  place: string;
}

export interface AwayTeam {
  id: number;
  name: string;
  picture: string;
  place: string;
  parent: Parent;
}

export interface Competition {
  id: number;
  name: string;
  picture: string;
  showStandings: boolean;
  showGoalDifference: boolean;
  showStats: boolean;
}

export interface Facility {
  id: number;
  name: string;
  address: string;
  place: string;
  latitude?: number;
  longitude?: number;
}

export interface CompetitionDetails {
  id: number;
  name: string;
  picture: string;
  showStandings: boolean;
  showGoalDifference: boolean;
  showStats: boolean;
}
