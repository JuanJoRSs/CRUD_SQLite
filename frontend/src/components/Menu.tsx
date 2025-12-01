import React, { useState } from 'react';
import { AppBar, Toolbar, Typography, Button, IconButton, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Box } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import HomeIcon from '@mui/icons-material/Home';
import AssessmentIcon from '@mui/icons-material/Assessment';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { authActions } from '../store/authSlice';
import type { RootState } from '../store/index';

// 1. Definimos la interfaz para las props
interface MenuProps {
  children?: React.ReactNode; // Esto permite que el componente tenga hijos
}

// 2. Añadimos las props a la función
export default function Menu({ children }: MenuProps) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const userData = useSelector((state: RootState) => state.authenticator);

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  const handleLogout = () => {
    dispatch(authActions.logout());
    navigate('/');
  };

  const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
      <List>
        <Link to="/home" style={{ textDecoration: 'none', color: 'inherit' }}>
            <ListItem disablePadding>
            <ListItemButton>
                <ListItemIcon><HomeIcon /></ListItemIcon>
                <ListItemText primary="Inicio" />
            </ListItemButton>
            </ListItem>
        </Link>

        <Link to="/reports" style={{ textDecoration: 'none', color: 'inherit' }}>
            <ListItem disablePadding>
            <ListItemButton>
                <ListItemIcon><AssessmentIcon /></ListItemIcon>
                <ListItemText primary="Informes" />
            </ListItemButton>
            </ListItem>
        </Link>

        <ListItem disablePadding onClick={handleLogout}>
          <ListItemButton>
            <ListItemIcon><ExitToAppIcon /></ListItemIcon>
            <ListItemText primary="Salir" />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
            onClick={toggleDrawer(true)}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Gestión de Colección
          </Typography>
          <Typography variant="subtitle1" sx={{ mr: 2 }}>
            Hola, {userData.userName || 'Usuario'}
          </Typography>
          <Button color="inherit" onClick={handleLogout}>Salir</Button>
        </Toolbar>
      </AppBar>
      <Drawer open={open} onClose={toggleDrawer(false)}>
        {DrawerList}
      </Drawer>
      
      {/* 3. AQUÍ RENDERIZAMOS LOS HIJOS (DASHBOARD) */}
      <Box component="main" sx={{ p: 3 }}>
        {children}
      </Box>
      
    </Box>
  );
}