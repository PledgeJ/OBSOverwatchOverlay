mod commands;
mod store;
mod types;
mod ws;

use store::StateStore;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let store = StateStore::new();

    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .manage(store)
        .invoke_handler(tauri::generate_handler![
            commands::set_active_game,
            commands::get_active_game,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
