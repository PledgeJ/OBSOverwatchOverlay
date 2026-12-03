use tauri::State;
use crate::store::StateStore;
use crate::types::{SupportedGame, MatchPayload};
use crate::ws::WsBroadcaster;

#[tauri::command]
pub async fn set_active_game(
  game: SupportedGame,
  store: State<'_, StateStore>,
  broadcaster: State<'_, WsBroadcaster>,
) -> Result<Option<MatchPayload>, String> {
  let match_payload = store.set_active_game(game).await;

  if let Some(ref payload) = match_payload {
    broadcaster.send(crate::types::WSPacket::MatchPacket(payload.clone()));
  }

  Ok(match_payload)
}

#[tauri::command]
pub async fn get_active_game(
  store: State<'_, StateStore>,
) -> Result<Option<SupportedGame>, String> {
  Ok(store.get_active_game().await)
}
