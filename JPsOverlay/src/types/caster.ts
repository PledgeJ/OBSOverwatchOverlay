export type CameraType = 'img' | 'vdo';

export interface CameraSource {
  camera_type: CameraType;
  camera_source_url: string;
}

export interface Caster {
  name: string;
  handle: string;
  camera: CameraSource;
}

export interface CasterPayload {
  casters: Caster[];
}
