mod commands;
mod store;
mod types;
mod ws;

use store::StateStore;

use crate::ws::WsBroadcaster;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let store = StateStore::new();
    let broadcaster = WsBroadcaster::new();

    // Start up WS server
    broadcaster.start_server(store.clone());

    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_fs::init())

        .manage(store)
        .manage(broadcaster)
        
        .invoke_handler(tauri::generate_handler![
            commands::set_active_game,
            commands::get_app_state,
            commands::get_active_match,
            commands::set_match_data,
            commands::set_overlay_mode,
            commands::set_casters,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
