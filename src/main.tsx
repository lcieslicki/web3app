import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { QueryProvider } from './app/providers/QueryProvider';
import { WagmiProvider } from './app/providers/WagmiProvider';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <WagmiProvider>
      <QueryProvider>
        <App />
      </QueryProvider>
    </WagmiProvider>
  </React.StrictMode>
);
