import { useRouteError } from 'react-router-dom';
import { Container, Typography, Box, Button } from '@mui/material';
import { Link } from 'react-router-dom'; // Para el botón de volver

export default function ErrorPage() {
  // Este hook nos da el detalle del error
  const error: any = useRouteError(); 
  console.error(error);

  return (
    <Container component="main" maxWidth="xs" sx={{ mt: 8, textAlign: 'center' }}>
      <Box>
        <Typography variant="h1" color="error">Oops!</Typography>
        <Typography variant="h5">Página no encontrada</Typography>
        <Typography sx={{ my: 2 }}>
          Lo sentimos, ha ocurrido un error inesperado.
        </Typography>
        <Typography color="text.secondary">
          <i>{error.statusText || error.message}</i>
        </Typography>
        <Button component={Link} to="/" variant="contained" sx={{ mt: 4 }}>
          Volver al inicio
        </Button>
      </Box>
    </Container>
  );
}