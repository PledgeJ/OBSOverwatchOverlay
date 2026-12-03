import { useState } from "react";
import "../App.css";

import { useAppState } from '../hooks/useAppState';
import { invoke } from '@tauri-apps/api/core';
import { OverwatchMatchData, SupportedGame } from "../types";

export default function ControlPanel() {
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

  const addScore = async () => {
    try {
      const currentOverwatchData = appState.match_data["OVERWATCH"]

      const newMatchState: OverwatchMatchData = {
        ...currentOverwatchData,
        scores: { team_1: currentOverwatchData.scores.team_1 + 1, team_2: 0 },
      };

      await invoke('update_match_data', {
        payload: { game: 'overwatch', ...newMatchState }
      });
    } catch (err) {
      console.error('Failed to add score:', err);
    }
  }

  return (
    <div className="dashboard">
      <h1>Active Game: {appState.active_game ?? 'None'}</h1>

      <div className="game-buttons">
        <button onClick={() => handleSwapGame('OVERWATCH')}>Overwatch</button>
        <button onClick={() => handleSwapGame('VALORANT')}>Valorant</button>
        <button onClick={() => handleSwapGame('ROCKET_LEAGUE')}>Rocket League</button>
      </div>

      <pre>{JSON.stringify(activeMatch, null, 2)}</pre>

      <button onClick={() => addScore()}>Incremement OW team1 score</button>

    </div>
  );
}
