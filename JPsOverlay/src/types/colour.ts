export interface TeamColour {
  main: string;
  text: string;
}

export interface BackgroundColour {
  main: string;
  secondary: string;
  accent: string;
  tertiary: string;
}

export interface TeamColours {
  team_1: TeamColour;
  team_2: TeamColour;
}

export interface ColourPayload {
  main: TeamColours;
  background: BackgroundColour;
  in_game: TeamColours;
}
