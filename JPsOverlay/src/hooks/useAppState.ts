import { useEffect, useState } from 'react';
import { invoke } from '@tauri-apps/api/core';
import { listen } from '@tauri-apps/api/event';
import { AppState } from '../types';

export function useAppState() {
  const [appState, setAppState] = useState<AppState | null>(null);

  const fetchState = () => {
    invoke<AppState>('get_app_state')
      .then((state) => {
        setAppState(state);
      })
      .catch(console.error);
  };

  useEffect(() => {
    // Initial Load
    fetchState();

    // Subscribe to rust events
    const unlistenPromise = listen('overlay-update', (event) => {
      console.log('Event received from Rust:', event.payload);
      // Fetch data when notified it's been updated
      fetchState();
    });

    return () => {
      unlistenPromise.then((unlisten) => unlisten());
    };
  }, []);

  return { appState, refetch: fetchState };
}
