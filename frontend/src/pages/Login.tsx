import React, { useState } from 'react';
import { Typography, Container, Button, Stack, Box, TextField, Avatar, Alert } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { useNavigate } from 'react-router-dom'; // 1. Importamos useNavigate

// Credenciales "falsas" de la base de datos
const bduser = 'juanjo'; // Cambia esto por tu usuario
const bdpasswd = '123'; // Cambia esto por tu contraseña

function Login() {
  // 2. Definimos el hook para navegar
  const navigate = useNavigate(); 
  
  // Estado para guardar lo que el usuario escribe
  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');
  
  // Estado para controlar la alerta de error (ya no necesitamos 'success')
  const [alertType, setAlertType] = useState<null | 'error'>(null);

  // Función que se llama al pulsar "Acceder"
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Evita que la página se recargue
    console.log('Usuario:', user, 'Contraseña:', password);

    // Lógica para comprobar el usuario
    if (user === bduser && password === bdpasswd) {
      // 3. Si es correcto, navegamos a /home
      navigate('/home');
    } else {
      // 4. Si es incorrecto, mostramos la alerta de error
      setAlertType('error'); 
    }
  };

  return (
    <Container component="main" maxWidth="xs" sx={{ mt: 8 }}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
          <LockOutlinedIcon />
        </Avatar>
        <Typography component="h1" variant="h5">
          Sistema de acceso
        </Typography>
        
        {/* El formulario */}
        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
          <TextField
            margin="normal"
            required // Campo requerido
            fullWidth
            id="user"
            label="Usuario"
            name="user"
            autoFocus
            value={user}
            onChange={(e) => setUser(e.target.value)} // Guarda el usuario
          />
          <TextField
            margin="normal"
            required // Campo requerido
            fullWidth
            name="password"
            label="Contraseña"
            type="password" // Oculta la contraseña
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)} // Guarda la contraseña
          />
          <Button
            type="submit" // Botón de tipo submit
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            Acceder
          </Button>

          {/* Renderizado Condicional (solo para el error) */}
          {alertType === 'error' && (
            <Alert severity="error">Usuario y/o contraseña incorrectos</Alert>
          )}

        </Box>
      </Box>
    </Container>
  );
}

export default Login;