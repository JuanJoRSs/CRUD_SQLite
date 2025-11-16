import React, { useState } from 'react';
import { Typography, Container, Button, Box, TextField, Avatar, Alert } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { useNavigate } from 'react-router-dom';

// --- 1. IMPORTACIONES DE REDUX ---
import { useDispatch } from 'react-redux';
import { authActions } from '../store/authSlice';

// Credenciales "falsas"
const bduser = 'juanjo';
const bdpasswd = '123';

function Login() {
  const navigate = useNavigate();
  
  // --- 2. DEFINIMOS EL 'DISPATCH' ---
  const dispatch = useDispatch();

  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');
  const [alertType, setAlertType] = useState<null | 'error'>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Usuario:', user, 'Contraseña:', password);

    if (user === bduser && password === bdpasswd) {
      // --- 3. ACCIÓN DE 'dispatch' ---
      // Enviamos el nombre de usuario y un rol a la 'store'
      dispatch(
        authActions.login({
          name: user, // El nombre de usuario del estado
          rol: 'administrador', // Un rol inventado
        })
      );
      
      // 4. Navegamos (como antes)
      navigate('/home');

    } else {
      setAlertType('error');
    }
  };

  return (
    <Container component="main" maxWidth="xs" sx={{ mt: 8 }}>
      {/* ... (El resto del <Box> del formulario sigue EXACTAMENTE IGUAL) ... */}
      <Box sx={{ display: 'flex', /*...etc...*/ }}>
        <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
          <LockOutlinedIcon />
        </Avatar>
        <Typography component="h1" variant="h5">
          Sistema de acceso
        </Typography>
        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
          <TextField
            margin="normal"
            required
            fullWidth
            label="Usuario"
            name="user"
            autoFocus
            value={user}
            onChange={(e) => setUser(e.target.value)}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name="password"
            label="Contraseña"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }}>
            Acceder
          </Button>
          {alertType === 'error' && (
            <Alert severity="error">Usuario y/o contraseña incorrectos</Alert>
          )}
        </Box>
      </Box>
    </Container>
  );
}

export default Login;