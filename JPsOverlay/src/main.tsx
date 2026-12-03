import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ControlPanel from './pages/ControlPanel';
import Overlay from './pages/Overlay';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Control Panel inside Tauri window */}
        <Route path="/" element={<ControlPanel />} />
        
        {/* Overlay opened by OBS */}
        <Route path="/overlay" element={<Overlay />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
