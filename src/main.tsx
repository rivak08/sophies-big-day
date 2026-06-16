import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Global error catching and visual rendering to inspect stack traces
window.addEventListener('error', (event) => {
  const root = document.getElementById('root');
  if (root) {
    root.innerHTML = `
      <div style="background: #fee2e2; border: 2px solid #ef4444; color: #991b1b; padding: 24px; font-family: monospace; border-radius: 8px; margin: 20px;">
        <h3 style="margin: 0 0 10px 0;">Runtime Error Caught:</h3>
        <p><strong>Message:</strong> ${event.message}</p>
        <p><strong>File:</strong> ${event.filename}:${event.lineno}:${event.colno}</p>
        <pre style="background: rgba(0,0,0,0.05); padding: 12px; border-radius: 4px; overflow-x: auto;">${event.error ? event.error.stack : 'No stack trace available'}</pre>
      </div>
    `;
  }
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

