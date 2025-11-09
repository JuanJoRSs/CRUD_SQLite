import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css';

import CssBaseline from '@mui/material/CssBaseline';
// Importa las herramientas para el tema
import { ThemeProvider, createTheme } from '@mui/material/styles';

// Este es el código que copiaste del "MUI Theme Creator" 
const miTema = createTheme({
  palette: {
    primary: {
      main: '#3f51b5', 
    },
    secondary: {
      main: '#f50057', 
    },
    background: {
      default: '#fafafa', 
      paper: '#ffffff'
    },
    text: {
      primary: 'rgba(0, 0, 0, 0.87)', 
      secondary: 'rgba(0, 0, 0, 0.6)'
    }
  },});


ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* 1. Usamos ThemeProvider para pasar el tema a toda la app  */}
    <ThemeProvider theme={miTema}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>,
);