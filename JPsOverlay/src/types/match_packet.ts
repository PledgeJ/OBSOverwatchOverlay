export interface Scores {
  team_1: number;
  team_2: number;
}

export interface MatchMap {
  map: string | null;
  team_1_ban: string | null;
  team_2_ban: string | null;
  winner: number | null;
}

export interface RocketLeagueInGame {
  team_1_score: number;
  team_2_score: number;
  time_remaining_secs: number;
}

export interface OverwatchMatchData {
  ft: number;
  scores: Scores;
  current_map_index: number;
  curr: MatchMap;
  prev: MatchMap[];
}

export interface ValorantMatchData {
  map_name: string | null;
  attacker_score: number;
  defender_score: number;
}

export interface RocketLeagueMatchData {
  ft: number;
  scores: Scores;
  in_game: RocketLeagueInGame;
}

// Matches #[serde(tag = "game", rename_all = "snake_case")]
export type MatchPayload =
  | ({ game: 'overwatch' } & OverwatchMatchData)
  | ({ game: 'valorant' } & ValorantMatchData)
  | ({ game: 'rocket_league' } & RocketLeagueMatchData);
  