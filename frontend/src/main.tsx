import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css';

import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// --- 1. IMPORTACIONES DE REDUX ---
import { Provider } from 'react-redux';
import { store } from './store/index.ts';

// (Aquí debería estar tu 'miTema' de la actividad anterior)
const miTema = createTheme({
  palette: {
    primary: { main: '#3f51b5' },
    secondary: { main: '#f50057' },
  },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* --- 2. ENVUELVE CON EL PROVIDER --- */}
    <Provider store={store}>
      <ThemeProvider theme={miTema}>
        <CssBaseline />
        <App />
      </ThemeProvider>
    </Provider>
  </React.StrictMode>,
);