use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct TeamColour {
  pub main: String,
  pub text: String,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct BackgroundColour {
  pub main: String,
  pub secondary: String,
  pub accent: String,
  pub tertiary: String,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct TeamColours {
  pub team_1: TeamColour,
  pub team_2: TeamColour,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct ColourPayload {
  pub main: TeamColours,
  pub background: BackgroundColour,
  pub in_game: TeamColours,
}
