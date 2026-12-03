import { SupportedGame } from "./game";

export interface AppState {
  active_game: SupportedGame | null;
  overlay_mode:  | null;
  team_setup: any;
  colours: any;
  casters: any;
  match_data: Record<SupportedGame, any>;
}
