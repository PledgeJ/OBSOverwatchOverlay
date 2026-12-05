use serde::{Deserialize, Serialize};

#[derive(Copy, Serialize, Deserialize, Debug, Clone, PartialEq, Eq, Hash)]
#[serde(rename_all = "SCREAMING_SNAKE_CASE")]
pub enum SupportedGame {
  Overwatch,
  RocketLeague,
  Valorant,
  CounterStrike2,
  MarvelRivals,
  Siege,
  LeagueOfLegends,
}
