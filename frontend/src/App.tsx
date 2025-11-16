import React from 'react';
// 1. Importa los componentes para enrutar
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

// 2. Importa tus páginas
import Login from './pages/Login.tsx';
import Home from './pages/Home.tsx';
import Reports from './pages/Reports.tsx';

// 3. Define la estructura de navegación 
const router = createBrowserRouter([
  {
    path: '/', // La URL raíz (http://localhost:5173/)
    element: <Login />, // Muestra la página de Login
    // (Más tarde añadiremos la página de error aquí)
  },
  {
    path: '/home', // La URL /home
    element: <Home />, // Muestra la página Home
  },
  {
    path: '/reports', // La URL /reports
    element: <Reports />, // Muestra la página Reports
  },
]);

function App() {
  // 4. Devuelve el "Proveedor de Rutas" 
  return (
    <RouterProvider router={router} />
  );
}

export default App;