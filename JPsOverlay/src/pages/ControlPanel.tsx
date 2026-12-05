import { useAppState } from '../hooks/useAppState';
import { Box, Typography } from "@mui/material";
import { Footer } from "../components/controlpanel/Footer";
import { Header } from "../components/controlpanel/Header";
import { Sidebar } from '../components/controlpanel/Sidebar';
import { useState } from 'react';
import { OverlayMode, OverlayPayload } from '../types';
import { invoke } from '@tauri-apps/api/core';
import { MenuTab } from '../types/menu_tab';
import { Casters } from '../components/controlpanel/tabs/caster/Casters';

export default function ControlPanel() {
  const [page, setPage] = useState<MenuTab>("SETUP");
  const { appState } = useAppState();

  if (!appState) return <div>Loading broadcast state...</div>;

  const activeGame = appState.active_game;
  // const activeMatch = activeGame ? appState.match_data[activeGame] : null;

  // const addScore = async () => {
  //   try {
  //     const currentOverwatchData = appState.match_data["OVERWATCH"]

  //     const newMatchState: OverwatchMatchData = {
  //       ...currentOverwatchData,
  //       scores: { team_1: currentOverwatchData.scores.team_1 + 1, team_2: 0 },
  //     };

  //     await invoke('set_match_data', {
  //       payload: { game: 'overwatch', ...newMatchState }
  //     });
  //   } catch (err) {
  //     console.error('Failed to add score:', err);
  //   }
  // }

  const handleSwapScene = async (newMode: OverlayMode) => {
    if (!appState.overlay_mode) return;

    try {
      const newOverlayPayload: OverlayPayload = {
        ...appState.overlay_mode,
        mode: newMode
      };

      await invoke('set_overlay_mode', { payload: newOverlayPayload });
    } catch (err) {
      console.error('Failed to swap scene:', err);
    }
  };

  if (!appState) {
    return (
      <Box sx={{
        width: '100vw', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center'
      }}>
        <Typography sx={{fontSize: 20, backgroundColor: 'var(--colour-bg)', p: 2, borderRadius: 3 }}>LOADING...</Typography>
      </Box>
    )
  }

  const renderMainPage = () => {
    switch (page) {
      case "SETUP":
        return <></>
      case "MATCH":
        return <></>
      case "CONTROL":
        return <></>
      case "ROSTERS":
        return <></>
      case "CASTERS":
        return <Casters casterData={appState.casters}/>
    }
  }

  return (
    <Box sx={{ 
      bgcolor: 'var(--colour-border-line)', 
      width: '100vw', height: '100vh', display: 'grid', gap: '3px',
      gridTemplateColumns: '170px 1fr 200px',
      gridTemplateRows: '70px 1fr 70px',
      gridTemplateAreas: `
        "header  header header"
        "sidebar main   main "
        "footer  footer footer"
      `,
    }}>

      {/* HEADER */}
      <Box sx={{ width: '100%', height: '100%', gridArea: 'header', bgcolor: 'var(--colour-bg)' }}>
        <Header active_game={activeGame} handleSwapScene={handleSwapScene}/>
      </Box>

      {/* MAIN */}
      <Box sx={{ width: '100%', height: '100%', gridArea: 'main', bgcolor: 'var(--colour-bg)', overflowY: 'scroll' }}>
        {renderMainPage()}
      </Box>

      {/* SIDEBAR */}
      <Box sx={{ width: '100%', height: '100%', gridArea: 'sidebar', bgcolor: 'var(--colour-bg)' }}>
        <Sidebar page={page} setPage={setPage} />
      </Box>

      {/* FOOTER */}
      <Box sx={{ width: '100%', height: '100%', gridArea: 'footer', bgcolor: 'var(--colour-bg)' }}>
        <Footer overlayPayload={appState.overlay_mode} active_game={activeGame} handleSwapScene={handleSwapScene}/>
      </Box>

    </Box>
  )
}
