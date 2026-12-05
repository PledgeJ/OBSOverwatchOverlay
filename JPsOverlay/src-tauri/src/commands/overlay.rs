use tauri::{ AppHandle, Emitter, State };
use crate::store::{ StateStore };
use crate::types::{ OverlayPayload, WSPacket };
use crate::ws::WsBroadcaster;

#[tauri::command]
pub async fn set_overlay_mode(
  payload: OverlayPayload,
  store: State<'_, StateStore>,
  broadcaster: State<'_, WsBroadcaster>,
  app_handle: AppHandle,
) -> Result<(), String> {
  store.set_overlay_mode(payload.clone()).await;

  let packet = WSPacket::OverlayPacket(payload);
  broadcaster.send(packet.clone());

  // Emit IPC to controlpanel
  let _ = app_handle.emit("overlay-update", &packet);

  Ok(())
}
