use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, Clone, Default)]
pub struct Scores {
  pub team_1: u8,
  pub team_2: u8,
}

#[derive(Serialize, Deserialize, Debug, Clone, Default)]
pub struct MatchMap {
  pub map: Option<String>,
  pub team_1_ban: Option<String>,
  pub team_2_ban: Option<String>,
  pub winner: Option<u8>,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct RocketLeagueInGame {
  pub team_1_score: u8,
  pub team_2_score: u8,
  pub time_remaining_secs: u16,
  // Add Boost meters
}


#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct OverwatchMatchData {
  pub ft: u8,
  pub scores: Scores,
  pub current_map_index: u8,
  pub curr: MatchMap,
  pub prev: Vec<MatchMap>,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct ValorantMatchData {
  pub map_name: Option<String>,
  pub attacker_score: u8,
  pub defender_score: u8,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct RocketLeagueMatchData {
  pub ft: u8,
  pub scores: Scores,
  pub in_game: RocketLeagueInGame,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
#[serde(tag = "game", rename_all = "snake_case")]
pub enum MatchPayload {
  Overwatch(OverwatchMatchData),
  Valorant(ValorantMatchData),
  RocketLeague(RocketLeagueMatchData)
}
