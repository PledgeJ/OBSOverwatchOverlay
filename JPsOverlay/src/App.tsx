import { useState } from "react";
import reactLogo from "./assets/react.svg";
import "./App.css";

import { useAppState } from './hooks/useAppState';
import { invoke } from '@tauri-apps/api/core';
import { SupportedGame } from "./types";

export default function App() {
  const { appState, refetch } = useAppState();

  if (!appState) return <div>Loading broadcast state...</div>;

  const activeGameKey = appState.active_game;
  const activeMatch = activeGameKey ? appState.match_data[activeGameKey] : null;

  const handleSwapGame = async (game: SupportedGame) => {
    try {
      await invoke('set_active_game', { game });
    } catch (err) {
      console.error('Failed to swap game:', err);
    }
  };

  return (
    <div className="dashboard">
      <h1>Active Game: {appState.active_game ?? 'None'}</h1>

      <div className="game-buttons">
        <button onClick={() => handleSwapGame('OVERWATCH')}>Overwatch</button>
        <button onClick={() => handleSwapGame('VALORANT')}>Valorant</button>
        <button onClick={() => handleSwapGame('ROCKET_LEAGUE')}>Rocket League</button>
      </div>

      <pre>{JSON.stringify(activeMatch, null, 2)}</pre>
    </div>
  );
}
