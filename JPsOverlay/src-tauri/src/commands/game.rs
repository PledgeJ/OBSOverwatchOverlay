use tauri::{AppHandle, Emitter, State};
use crate::store::{AppState, StateStore};
use crate::types::{MatchPayload, SupportedGame, WSPacket};
use crate::ws::WsBroadcaster;

#[tauri::command]
pub async fn set_active_game(
  game: SupportedGame,
  store: State<'_, StateStore>,
  broadcaster: State<'_, WsBroadcaster>,
  app_handle: AppHandle,
) -> Result<Option<MatchPayload>, String> {
  let match_payload = store.set_active_game(game).await;

  if let Some(ref payload) = match_payload {
    let packet = WSPacket::MatchPacket(payload.clone());

    // Send WS packet
    broadcaster.send(packet.clone());

    // Emit IPC to controlpanel
    let _ = app_handle.emit("overlay-update", &packet);
  }

  Ok(match_payload)
}

#[tauri::command]
pub async fn update_match_data(
  payload: MatchPayload,
  store: State<'_, StateStore>,
  broadcaster: State<'_, WsBroadcaster>,
  app_handle: AppHandle,
) -> Result<(), String> {
  store.set_match_payload(payload.clone()).await;

  let packet = WSPacket::MatchPacket(payload);
  broadcaster.send(packet.clone());

  // Emit IPC to controlpanel
  let _ = app_handle.emit("overlay-update", &packet);

  Ok(())
}

/// Fetch complete state snapshot
#[tauri::command]
pub async fn get_app_state(
  store: State<'_, StateStore>,
) -> Result<AppState, String> {
  Ok(store.get_snapshot().await)
}

#[tauri::command]
pub async fn get_active_match(
  store: State<'_, StateStore>,
) -> Result<Option<MatchPayload>, String> {
  Ok(store.get_active_match_payload().await)
}
