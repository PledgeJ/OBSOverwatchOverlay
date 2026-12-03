use std::collections::HashMap;
use std::sync::Arc;
use serde::Serialize;
use tokio::sync::RwLock;

use crate::types::{
  BackgroundColour, CasterPayload, ColourPayload, ListenIn, MatchMap, MatchPayload, Modifier, OverlayMode, OverlayPayload, OverwatchMatchData, PopUp, RocketLeagueInGame, RocketLeagueMatchData, Scores, SetupPayload, SupportedGame, Team, TeamColour, TeamColours, ValorantMatchData,
};

#[derive(Debug, Clone, Serialize)]
pub struct AppState {
  pub active_game: Option<SupportedGame>,
  pub overlay_mode: Option<OverlayPayload>,
  pub setup: Option<SetupPayload>,
  pub colours: Option<ColourPayload>,
  pub casters: Option<CasterPayload>,
  pub match_data: HashMap<SupportedGame, MatchPayload>,
}

// Setting defaults for the store
impl Default for AppState {
  fn default() -> Self {
    let mut match_data = HashMap::new();

    // Overwatch
    match_data.insert(
      SupportedGame::Overwatch,
      MatchPayload::Overwatch(OverwatchMatchData {
        ft: 3,
        scores: Scores {
          team_1: 0,
          team_2: 0,
        },
        current_map_index: 0,
        curr: MatchMap {
          map: None,
          team_1_ban: None,
          team_2_ban: None,
          winner: None,
        },
        prev: vec![],
      }),
    );
    
    // Rocket League
    match_data.insert(
      SupportedGame::RocketLeague,
      MatchPayload::RocketLeague(RocketLeagueMatchData {
        ft: 4,
        scores: Scores {
          team_1: 0,
          team_2: 0,
        },
        in_game: RocketLeagueInGame {
          team_1_score: 0,
          team_2_score: 0,
          time_remaining_secs: 300,
        }
      }),
    );

    // Valorant
    match_data.insert(
      SupportedGame::Valorant,
      MatchPayload::Valorant(ValorantMatchData {
        map_name: None,
        attacker_score: 0,
        defender_score: 0,
      }),
    );

    Self {
      active_game: Some(SupportedGame::Overwatch),

      overlay_mode: Some(OverlayPayload {
        mode: OverlayMode::StartingSoon,
        modifier: Modifier {
          in_game_flipped: false,
          listenin: ListenIn {
            team_1: false,
            team_2: false,
          },
          in_game_camera: false,
        },
        pop_up: PopUp {
          show: false,
          message: None,
        }
      }),

      setup: Some(SetupPayload {
        team_1: Team {
          name: "Team1".into(),
          logo: None,
          roster: vec![],
        },
        team_2: Team {
          name: "Team2".into(),
          logo: None,
          roster: vec![],
        },
        title: "Title".into(),
      }),

      colours: Some(ColourPayload { 
        main: TeamColours {
          team_1: TeamColour {
            main: "#ec8dce".into(),
            text: "#e0e0e0".into(),
          },
          team_2: TeamColour {
            main: "#c21e3f".into(),
            text: "#e0e0e0".into(),
          }
        }, 
        background: BackgroundColour {
          main:      "#253756".into(),
          secondary: "#192943".into(),
          accent:    "#a4c7f4".into(),
          tertiary:  "#152237".into(),
        }, 
        in_game: TeamColours {
          team_1: TeamColour {
            main: "#1e95c4".into(),
            text: "#e0e0e0".into(),
          },
          team_2: TeamColour {
            main: "#c56ac5".into(),
            text: "#e0e0e0".into(),
          }
        }, 
      }),

      casters: Some(CasterPayload { 
        casters: vec![], 
      }),

      match_data,
    }

  }
}

#[derive(Clone)]
pub struct StateStore {
  state: Arc<RwLock<AppState>>,
}

impl StateStore {
  // Constructor
  pub fn new() -> Self {
    Self {
      // Memory store
      state: Arc::new(RwLock::new(AppState::default())),
    }
  }

  /// Swaps the active game and sets matchData to current game
  pub async fn set_active_game(&self, game: SupportedGame) -> Option<MatchPayload> {
    let mut guard = self.state.write().await;
    guard.active_game = Some(game);
    guard.match_data.get(&game).cloned()
  }

  /// Get the active game
  pub async fn get_active_game(&self) -> Option<SupportedGame> {
    let guard = self.state.read().await;
    guard.active_game
  }

  /// Get match data of the active game
  pub async fn get_active_match_payload(&self) -> Option<MatchPayload> {
    let guard = self.state.read().await;
    guard
      .active_game
      .and_then(|game| guard.match_data.get(&game).cloned())
  }

  /// Update match data
  pub async fn update_match_payload(&self, payload: MatchPayload) {
    let mut guard = self.state.write().await;

    // Determine which game type the payload is
    let game = match &payload {
      MatchPayload::Overwatch(_) => SupportedGame::Overwatch,
      MatchPayload::Valorant(_) => SupportedGame::Valorant,
      MatchPayload::RocketLeague(_) => SupportedGame::RocketLeague,
    };

    guard.match_data.insert(game, payload);
  }

  // Setter functions

  pub async fn set_overlay_mode(&self, mode:OverlayPayload ) {
    self.state.write().await.overlay_mode = Some(mode);
  }

  pub async fn set_team_setup(&self, setup: SetupPayload) {
    self.state.write().await.setup = Some(setup);
  }

  pub async fn set_casters(&self, casters: CasterPayload) {
    self.state.write().await.casters = Some(casters);
  }

  pub async fn set_colours(&self, colours: ColourPayload) {
    self.state.write().await.colours = Some(colours);
  }

  // Returns the entire state
  pub async fn get_snapshot(&self) -> AppState {
    self.state.read().await.clone()
  }

  pub fn print_data(&self) {
    let store_handle = self.clone();
    tokio::spawn(async move {
      let snapshot = store_handle.get_snapshot().await;
      println!("--- AppState Initialized ---");
      println!("{:#?}", snapshot);
      println!("----------------------------");
    });
  }
}
