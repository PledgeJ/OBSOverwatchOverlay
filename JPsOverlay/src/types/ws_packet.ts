import { CasterPayload } from './caster';
import { ColourPayload } from './colour';
import { MatchPayload } from './match_packet';
import { SetupPayload } from './setup';
import { OverlayPayload } from './overlay';

// Matches #[serde(tag = "packet_type", content = "payload", rename_all = "snake_case")]
export type WSPacket =
  | { packet_type: 'match_packet'; payload: MatchPayload }
  | { packet_type: 'colour_packet'; payload: ColourPayload }
  | { packet_type: 'caster_packet'; payload: CasterPayload }
  | { packet_type: 'overlay_packet'; payload: OverlayPayload }
  | { packet_type: 'setup_packet'; payload: SetupPayload };
  