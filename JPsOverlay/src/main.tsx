import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ControlPanel from './pages/ControlPanel';
import Overlay from './pages/Overlay';

import { ThemeProvider } from '@mui/material'
import { theme } from './theme'

import "./App.css";
import "./colours.css"

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <Routes>
          {/* Control Panel inside Tauri window */}
          <Route path="/" element={<ControlPanel />} />
          
          {/* Overlay opened by OBS */}
          <Route path="/overlay" element={<Overlay />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>
);
