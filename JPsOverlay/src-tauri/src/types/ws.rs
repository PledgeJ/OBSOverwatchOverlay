use serde::{Deserialize, Serialize};

use super::caster::CasterPayload;
use super::colour::ColourPayload;
use super::match_packet::MatchPayload;
use super::setup::SetupPayload;
use super::trigger::TriggerPayload;

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq, Hash)]
#[serde(rename_all = "SCREAMING_SNAKE_CASE")]
pub enum SupportedGame {
  Overwatch,
  RocketLeague,
  Valorant,
  CounterStrike2,
  MarvelRivals,
  Seige,
  LeagueOfLegends,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
#[serde(tag = "packet_type", content = "payload", rename_all = "snake_case")]
pub enum WSPacket {
  MatchPacket(MatchPayload),
  ColourPacket(ColourPayload),
  CasterPacket(CasterPayload),
  TriggerPacket(TriggerPayload),
  SetupPacket(SetupPayload)
}
