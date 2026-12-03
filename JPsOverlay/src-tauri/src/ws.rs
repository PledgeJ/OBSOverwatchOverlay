use tokio::sync::broadcast;
use crate::types::WSPacket;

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
}
