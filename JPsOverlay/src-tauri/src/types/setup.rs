use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, Clone, Default)]
pub struct RosterPlayer {
  pub name: String,
  pub hero: String,
}

#[derive(Serialize, Deserialize, Debug, Clone, Default)]
pub struct Team {
  pub name: String,
  pub logo: Option<String>,
  pub roster: Vec<RosterPlayer>
}

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct SetupPayload {
  pub team_1: Team,
  pub team_2: Team,
  pub title: String,
}
