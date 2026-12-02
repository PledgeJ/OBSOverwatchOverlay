use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, Clone, Default)]
pub struct Scores {
  pub team1: String,
  pub team2: String,
}

#[derive(Serialize, Deserialize, Debug, Clone, Default)]
pub struct MatchMap {
  pub map: String,
  pub team_1_ban: String,
  pub team_2_ban: String,
  pub winner: u8,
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
  pub map_name: String,
  pub attacker_score: u8,
  pub defender_score: u8,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct RocketLeagueMatchData {
  pub arena: String,
  pub blue_score: u8,
  pub orange_score: u8,
  pub time_remaining_secs: u16,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
#[serde(tag = "game", rename_all = "snake_case")]
pub enum MatchPayload {
  Overwatch(OverwatchMatchData),
  Valorant(ValorantMatchData),
  RocketLeague(RocketLeagueMatchData)
}
