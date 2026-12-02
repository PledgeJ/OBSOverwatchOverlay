use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
#[serde(rename_all = "snake_case")]
pub enum OverlayMode {
  StartingSoon,
  MapScreen,
  InGame,
  Intermission,
  Ended,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct ListenIn {
  pub team_1: bool,
  pub team_2: bool,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct Modifier {
  pub in_game_flipped: bool,
  pub listenin: ListenIn,
  pub in_game_camera: bool,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct TriggerPayload {
  pub mode: OverlayMode,
  pub modifier: Modifier,
}
