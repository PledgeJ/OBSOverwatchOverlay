import { Box, Button, Typography } from '@mui/material';
import React from 'react';
import { OverlayMode, OverlayPayload } from '../../types';

import { invoke } from '@tauri-apps/api/core';

interface FooterProps {
  overlayPayload: OverlayPayload | null;
}

export function Footer({
  overlayPayload,
}: FooterProps): React.JSX.Element {
  const mode = overlayPayload?.mode

  const handleSwapScene = async (newMode: OverlayMode) => {
    if (!overlayPayload) return;

    try {
      const newOverlayPayload: OverlayPayload = {
        ...overlayPayload,
        mode: newMode
      };

      await invoke('set_overlay_mode', { payload: newOverlayPayload });
    } catch (err) {
      console.error('Failed to swap scene:', err);
    }
  };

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
      > BANS </Button>

      <Button 
        variant="scene" color={ mode=='map_pool' ? 'live' : undefined } 
        onClick={() => handleSwapScene("map_pool")}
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