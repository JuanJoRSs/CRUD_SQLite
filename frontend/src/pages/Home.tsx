import React from 'react';
// Como movimos la carpeta, ahora estos imports SI funcionan
import Menu from '../components/Menu'; 
import Dashboard from '../components/Dashboard'; 

export default function Home() {
  return (
    <>
        {/* El Menú envuelve el contenido o se pone arriba */}
        <Menu>
            <Dashboard />
        </Menu>
    </>
  );
}