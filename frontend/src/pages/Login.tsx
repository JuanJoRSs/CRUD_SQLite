import { Typography, Container, Button, Stack } from '@mui/material';

function Login() {
  return (
    // Requisito: Usar un <Container> 
    <Container>
      
      {/* Requisito: Varios Typography con colores del tema  */}
      <Typography variant="h1" color="primary">Página de Login</Typography>
      <Typography variant="h2" color="secondary">Juan José Romero</Typography>
      <Typography variant="h3" color="error">Ejemplo H3</Typography>
      <Typography variant="subtitle1" color="text.secondary">
        Esto es un subtítulo (subtitle1)
      </Typography>
      <Typography variant="body1" color="text.primary">
        Esto es el cuerpo del texto (body1).
      </Typography>
      <Typography variant="caption" display="block">
        Esto es un texto 'caption'.
      </Typography>
      
      <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
        {/* Requisito: Varios Botones con colores del tema  */}
        <Button variant="contained" color="primary">Botón Primary</Button>
        <Button variant="outlined" color="secondary">Botón Secondary</Button>
        <Button variant="text" color="success">Botón Success</Button>
        <Button variant="contained" color="error">Botón Error</Button>
      </Stack>

    </Container>
  );
}

export default Login;