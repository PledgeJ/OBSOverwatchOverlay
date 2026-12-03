use serde::{Deserialize, Serialize};

use super::caster::CasterPayload;
use super::colour::ColourPayload;
use super::match_packet::MatchPayload;
use super::setup::SetupPayload;
use super::overlay::OverlayPayload;

#[derive(Serialize, Deserialize, Debug, Clone)]
#[serde(tag = "packet_type", content = "payload", rename_all = "snake_case")]
pub enum WSPacket {
  MatchPacket(MatchPayload),
  ColourPacket(ColourPayload),
  CasterPacket(CasterPayload),
  OverlayPacket(OverlayPayload),
  SetupPacket(SetupPayload)
}
