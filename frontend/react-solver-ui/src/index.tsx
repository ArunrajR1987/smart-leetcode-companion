import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; // For Tailwind CSS imports

const root = ReactDOM.createRoot(document.getElementById('app-container')!);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);