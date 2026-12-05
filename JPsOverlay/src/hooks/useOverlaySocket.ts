import { useEffect, useState } from 'react';
import { WSPacket } from '../types';

const wsUrl: string = 'ws://127.0.0.1:8080/ws';

export function useOverlaySocket(onPacket: (packet: WSPacket) => void) {
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    let ws: WebSocket | null = null;

    const connect = () => {
      ws = new WebSocket(wsUrl);

      ws.onopen = () => {
        console.log('[Overlay] Connected to Rust WebSocket server');
        setIsConnected(true);
      };

      ws.onmessage = (event) => {
        try {
          const parsedPacket: WSPacket = JSON.parse(event.data);
          onPacket(parsedPacket)
        } catch (err) {
          console.error('[Overlay] Error parsing WebSocket message:', err);
        }
      };

      ws.onclose = () => {
        setIsConnected(false);
        console.log('[Overlay] Disconnected');
      };

      ws.onerror = (err) => {
        console.error('[Overlay] WebSocket error:', err);
        ws?.close();
      };
    };

    connect();

    return () => {
      ws?.close();
    };
  }, [onPacket]);

  return { isConnected };
}
