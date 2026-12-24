import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { initMotionSystem } from './motion/useMotionHooks';
import './styles/globals.css';

// Initialize progressive-enhancement motion flag before first paint
initMotionSystem();

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
