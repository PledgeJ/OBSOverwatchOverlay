export type OverlayMode =
  | 'starting_soon'
  | 'map_screen'
  | 'in_game'
  | 'caster_camera'
  | 'bans'
  | 'map_pool'
  | 'roster'
  | 'winner'
  | 'player' // Not in scene list

export interface ListenIn {
  team_1: boolean;
  team_2: boolean;
}

export interface Modifier {
  in_game_flipped: boolean;
  listenin: ListenIn;
  in_game_camera: boolean;
}

export interface PopUp {
  show: boolean;
  message: string | null;
}

export interface OverlayPayload {
  mode: OverlayMode;
  modifier: Modifier;
  pop_up: PopUp;
}
