import React, { useCallback } from 'react';
import { useState, useEffect } from 'react';
import { useOverlaySocket } from '../hooks/useOverlaySocket';
import { AppState, MatchPayload, SupportedGame, WSPacket } from '../types';

export default function Overlay() {
  const [state, setState] = useState<AppState>({
    active_game: null,
    overlay_mode: null,
    setup: null,
    colours: null,
    casters: null,
    match_data: {} as Record<SupportedGame, MatchPayload>,
  });

  const handlePacket = useCallback((packet: WSPacket) => {
    console.log('[Overlay] WS Packet received: ', packet.packet_type)

    setState((prev) => {
      switch (packet.packet_type) {
        case 'match_packet': {
          const payload = packet.payload;
          const game = payload.game.toUpperCase() as SupportedGame;
          return {
            ...prev,
            active_game: game,
            match_data: {
              ...(prev.match_data ?? ({} as Record<SupportedGame, MatchPayload>)),
              [game]: payload,
            },
          };
        }
        case 'setup_packet':
          return { ...prev, setup: packet.payload };
        case 'colour_packet':
          return { ...prev, colours: packet.payload };
        case 'caster_packet':
          return { ...prev, casters: packet.payload };
        case 'overlay_packet':
          return { ...prev, overlay_mode: packet.payload };
        default:
          return prev;
      }
    })
  }, [])

  const { isConnected } = useOverlaySocket(handlePacket);

  if (!isConnected) {
    return (
      <h1>DISCONNECTED</h1>
    )
  }

  return (
    <>
      <pre>{JSON.stringify(state.active_game, null, 2)}</pre>
      <pre>{JSON.stringify(state.match_data, null, 2)}</pre>
      <pre>{JSON.stringify(state.overlay_mode, null, 2)}</pre>
      <pre>{JSON.stringify(state.setup, null, 2)}</pre>
      <pre>{JSON.stringify(state.colours, null, 2)}</pre>
      <pre>{JSON.stringify(state.casters, null, 2)}</pre>
    </>
  );
}