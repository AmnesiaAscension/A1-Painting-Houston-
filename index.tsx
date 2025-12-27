
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// Initialize the React root and render the application
const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
