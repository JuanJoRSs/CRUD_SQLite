import React, { useState } from "react";
import { Container, TextField, Button, Typography, Card, CardContent, Stack, Box, Alert, Avatar } from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { authActions } from "../store/authSlice";

export default function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [data, setData] = useState({ usuario: "", password: "" });
  const [error, setError] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
        const response = await fetch(`http://localhost:3030/login?user=${data.usuario}&password=${data.password}`);
        const resJson = await response.json();

        if (resJson.data && resJson.data.length > 0) {
            dispatch(authActions.login({
                name: resJson.data[0].nombre,
                rol: resJson.data[0].rol
            }));
            navigate("/home");
        } else {
            setError(true);
        }
    } catch (err) {
        console.error(err);
        setError(true);
    }
  };

  return (
      <Container maxWidth="xs" sx={{ mt: 8 }}>
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Avatar sx={{ m: 1, bgcolor: "secondary.main" }}><LockIcon /></Avatar>
            <Typography component="h1" variant="h5">Sistema de acceso</Typography>
            <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
                <TextField margin="normal" required fullWidth label="Usuario" name="usuario" autoFocus value={data.usuario} onChange={handleChange} />
                <TextField margin="normal" required fullWidth name="password" label="Contraseña" type="password" value={data.password} onChange={handleChange} />
                <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }}>ACCEDER</Button>
                {error && <Alert severity="error">Usuario incorrecto</Alert>}
            </Box>
        </Box>
      </Container>
  );
}