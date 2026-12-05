import { Box, Button, FormControl, MenuItem, Select, Typography } from '@mui/material';
import React from 'react';
import { OverlayMode, SupportedGame } from '../../types';

import { invoke } from '@tauri-apps/api/core';
import { getVersion } from '@tauri-apps/api/app';

interface HeaderProps {
  active_game: SupportedGame | null;
  handleSwapScene: (newMode: OverlayMode) => void;
}

export function Header({
  active_game,
  handleSwapScene,
}: HeaderProps): React.JSX.Element {

  const [version, setVersion] = React.useState('');

  React.useEffect(() => {
    getVersion().then(setVersion);
  }, []);

  const handleSwapGame = async (game: SupportedGame) => {
    if (!game) return;

    handleSwapScene("starting_soon");

    try {
      await invoke('set_active_game', { game });
    } catch (err) {
      console.error('Failed to swap game:', err);
    }
  };

  return (
    <Box sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', ml: 2, mr: 0.7, gap: 1 }}>
      <Box sx={{ display: 'flex', alignItems: 'flex-end' }}>
        <Typography sx={{ fontSize: 27, color: 'var(--colour-text-main)', mr: 1 }}>JPs Overlay</Typography>
        <Typography sx={{ fontSize: 12, color: 'var(--colour-text-mute)', mr: 2, mb: 0.5 }}>v{version}</Typography>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5}}>
        {active_game == "OVERWATCH" && (
          <Button variant='scene' disabled>Open game</Button>
        )}

        <Box sx={{ minWidth: 150 }}>
          <FormControl fullWidth>
            <Select
              id="game-select"
              value={active_game}
              onChange={(e) => handleSwapGame(e.target.value as SupportedGame)}
            >
              <MenuItem value={"OVERWATCH"}>Overwatch</MenuItem>
              <MenuItem value={"ROCKET_LEAGUE"}>Rocket League</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Box>

    </Box>
  )
}