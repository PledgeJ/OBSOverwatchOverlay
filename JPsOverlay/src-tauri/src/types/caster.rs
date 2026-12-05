use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct CameraSource {
  pub camera_source_url: String,
  pub camera_image_url: String,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct Caster {
  pub name: String,
  pub handle: String,
  pub camera: CameraSource,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct CasterPayload {
  pub casters: Vec<Caster>,
}
