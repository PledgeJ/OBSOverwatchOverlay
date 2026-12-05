import { Box, Button, Typography } from '@mui/material';
import React from 'react';
import { OverlayMode, OverlayPayload, SupportedGame } from '../../types';

import { invoke } from '@tauri-apps/api/core';

interface FooterProps {
  overlayPayload: OverlayPayload | null;
  active_game: SupportedGame | null;
  handleSwapScene: (newMode: OverlayMode) => void;
}

export function Footer({
  overlayPayload,
  active_game,
  handleSwapScene,
}: FooterProps): React.JSX.Element {
  const mode = overlayPayload?.mode

  return (
    <Box sx={{ height: '100%', display: 'flex', alignItems: 'center', ml: 3, gap: 1 }}>
      <Typography sx={{ fontSize: 12, color: 'var(--colour-text-mute)', mr: 2 }}>SCENES</Typography>

      <Button 
        variant="scene" color={ mode=='starting_soon' ? 'live' : undefined } 
        onClick={() => handleSwapScene("starting_soon")}
      > STARTING SOON </Button>

      <Button 
        variant="scene" color={ mode=='map_screen' ? 'live' : undefined }
        onClick={() => handleSwapScene("map_screen")}
      > MAP SCREEN </Button>

      <Button 
        variant="scene" color={ mode=='in_game' ? 'live' : undefined } 
        onClick={() => handleSwapScene("in_game")}
      > IN GAME </Button>

      <Button
        variant="scene" color={ mode=='caster_camera' ? 'live' : undefined } 
        onClick={() => handleSwapScene("caster_camera")}
      > Cameras </Button>

      <Button 
        variant="scene" color={ mode=='bans' ? 'live' : undefined } 
        onClick={() => handleSwapScene("bans")}
        disabled={[null, "ROCKET_LEAGUE"].includes(active_game)}
      > BANS </Button>

      <Button 
        variant="scene" color={ mode=='map_pool' ? 'live' : undefined } 
        onClick={() => handleSwapScene("map_pool")}
        disabled={[null, "ROCKET_LEAGUE"].includes(active_game)}
      > MAP POOL </Button>

      <Button 
        variant="scene" color={ mode=='roster' ? 'live' : undefined } 
        onClick={() => handleSwapScene("roster")}
      > ROSTER </Button>

      <Button 
        variant="scene" color={ mode=='winner' ? 'live' : undefined } sx={{ mr: 1.4 }} 
        onClick={() => handleSwapScene("winner")}
      > WINNER </Button>

    </Box>
  )
}