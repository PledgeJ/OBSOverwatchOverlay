export interface RosterPlayer {
  name: string;
  hero: string;
}

export interface Team {
  name: string;
  logo: string | null;
  roster: RosterPlayer[];
}

export interface SetupPayload {
  team_1: Team;
  team_2: Team;
  title: string;
}
