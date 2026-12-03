import { CasterPayload } from "./caster";
import { ColourPayload } from "./colour";
import { SupportedGame } from "./game";
import { OverlayPayload } from "./overlay";
import { SetupPayload } from "./setup";

export interface AppState {
  active_game: SupportedGame | null;
  overlay_mode: OverlayPayload | null;
  setup: SetupPayload | null;
  colours: ColourPayload | null;
  casters: CasterPayload | null;
  match_data: Record<SupportedGame, any>;
}
