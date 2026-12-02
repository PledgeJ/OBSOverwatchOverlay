use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, Clone, Default)]
pub struct RosterPlayer {
  pub name: String,
  pub hero: String,
}

#[derive(Serialize, Deserialize, Debug, Clone, Default)]
pub struct Team {
  pub name: String,
  pub logo: String,
  pub roster: Vec<RosterPlayer>
}

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct SetupPayload {
  team_1: Team,
  team_2: Team,
  title: String,
}
