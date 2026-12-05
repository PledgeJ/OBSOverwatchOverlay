use axum::{
    extract::ws::{Message, WebSocket, WebSocketUpgrade},
    extract::State,
    response::IntoResponse,
    routing::get,
    Router,
};
use tokio::sync::broadcast;
use crate::types::WSPacket;
use crate::store::StateStore;

#[cfg(not(debug_assertions))]
use axum_embed::ServeEmbed;

#[cfg(not(debug_assertions))]
use rust_embed::RustEmbed;

#[cfg(debug_assertions)]
use tower_http::services::ServeDir;

#[cfg(not(debug_assertions))]
#[derive(RustEmbed, Clone)]
#[folder = "../dist"]
pub struct Assets;

#[derive(Clone)]
pub struct WsAppState {
    pub broadcaster: WsBroadcaster,
    pub store: StateStore,
}

#[derive(Clone)]
pub struct WsBroadcaster {
  sender: broadcast::Sender<WSPacket>,
}

impl WsBroadcaster {
  pub fn new() -> Self {
    let (sender, _) = broadcast::channel(100);
    Self { sender }
  }

  pub fn send(&self, packet: WSPacket) {
    let _ = self.sender.send(packet);
  }

  pub fn subscribe(&self) -> broadcast::Receiver<WSPacket> {
    self.sender.subscribe()
  }

  /// Start WS server
  pub fn start_server(&self, store: StateStore) {
    let state = WsAppState {
      broadcaster: self.clone(),
      store,
    };

    tauri::async_runtime::spawn(async move {
      let app = Router::new()
        .route("/ws", get(ws_handler));

      #[cfg(not(debug_assertions))]
      let serve_assets = ServeEmbed::<Assets>::with_index("index.html");

      #[cfg(debug_assertions)]
      let app = app.fallback_service(ServeDir::new("../dist"));

      let app = app.with_state(state);

      let listener = tokio::net::TcpListener::bind("127.0.0.1:8080")
        .await
        .expect("Failed to bind WS server port 8080");

      println!("[Server] Listening on http://127.0.0.1:8080");
      axum::serve(listener, app).await.unwrap();
    });
  }
}

async fn ws_handler(
    ws: WebSocketUpgrade,
    State(app_state): State<WsAppState>,
) -> impl IntoResponse {
    ws.on_upgrade(|socket| handle_socket(socket, app_state))
}

async fn send_packet(socket: &mut WebSocket, packet: WSPacket) -> bool {
  if let Ok(json) = serde_json::to_string(&packet) {
    socket.send(Message::Text(json.into())).await.is_ok()
  } else {
    false
  }
}

async fn handle_socket(mut socket: WebSocket, app_state: WsAppState) {
  // Subscribe for packet updates
  let mut rx = app_state.broadcaster.subscribe();

  // Initial send
  let snapshot = app_state.store.get_snapshot().await;
  
  if let Some(active_game) = snapshot.active_game {
    if let Some(match_data) = snapshot.match_data.get(&active_game) {
      send_packet(&mut socket, WSPacket::MatchPacket(match_data.clone())).await;
      // println!("{}", format!("{:?}", match_data));
    }
    // println!("Sent match");
  }

  if let Some(setup) = snapshot.setup {
    send_packet(&mut socket, WSPacket::SetupPacket(setup.clone())).await;
    // println!("{}", format!("{:?}", setup));
    // println!("Sent setup");
  }

  if let Some(colours) = snapshot.colours {
    send_packet(&mut socket, WSPacket::ColourPacket(colours.clone())).await;
    // println!("{}", format!("{:?}", colours));
    // println!("Sent colours");
  }

  if let Some(casters) = snapshot.casters {
    send_packet(&mut socket, WSPacket::CasterPacket(casters.clone())).await;
    // println!("{}", format!("{:?}", casters));
    // println!("Sent casters");
  }

  if let Some(overlay_mode) = snapshot.overlay_mode {
    send_packet(&mut socket, WSPacket::OverlayPacket(overlay_mode.clone())).await;
    // println!("{}", format!("{:?}", overlay_mode));
    // println!("Sent overlay");
  }

  // When broadcaster.send() is called
  while let Ok(packet) = rx.recv().await {
    if !send_packet(&mut socket, packet).await {
      break;
    }
  }
}

