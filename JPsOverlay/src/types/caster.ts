export interface CameraSource {
  camera_source_url: string;
  camera_image_url: string;
}

export interface Caster {
  name: string;
  handle: string;
  camera: CameraSource;
}

export interface CasterPayload {
  casters: Caster[];
}
