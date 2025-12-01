import React, { useState, useEffect } from 'react';
import { Box, Paper, Typography, TextField, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip } from '@mui/material';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';

interface ItemType {
    id?: number;
    nombre: string;
    marca: string;
    tipo: string;
    precio: number;
}

const itemInitialState: ItemType = { nombre: '', marca: '', tipo: '', precio: 0 };

export default function Dashboard() {
    const [item, setItem] = useState(itemInitialState);
    const [tableData, setTableData] = useState<ItemType[]>([]);

    // Función para cargar datos (reutilizable)
    const cargarDatos = () => {
        fetch('http://localhost:3030/getItems')
            .then(res => res.json())
            .then(data => {
                console.log("Datos cargados:", data);
                setTableData(data.data || []);
            })
            .catch(err => console.error("Error al cargar:", err));
    };

    // Cargar datos al inicio
    useEffect(() => {
        cargarDatos();
    }, []);

    // Manejar cambios en el formulario
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setItem({ 
            ...item, 
            [name]: name === 'precio' ? parseFloat(value) : value 
        });
    };

    // Insertar datos
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await fetch('http://localhost:3030/addItem', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(item)
            });
            
            alert('Producto insertado correctamente');
            setItem(itemInitialState); // Limpiar form
            cargarDatos(); // Recargar tabla
        } catch (error) {
            console.error("Error al insertar:", error);
        }
    };

    // Borrar datos
    const handleDelete = async (id: number) => {
        if (!confirm('¿Seguro que quieres borrar este producto?')) return;
        
        try {
            await fetch(`http://localhost:3030/deleteItem?id=${id}`, { method: 'DELETE' });
            alert('Producto eliminado');
            cargarDatos(); // Recargar tabla
        } catch (error) {
            console.error("Error al borrar:", error);
        }
    };

    return (
        <Box sx={{ p: 3 }}>
            {/* FORMULARIO */}
            <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
                <Typography variant="h5" gutterBottom color="primary">Registro de Productos - SQLite</Typography>
                <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                    <TextField label="Nombre del Producto" name="nombre" value={item.nombre} onChange={handleChange} required fullWidth sx={{ maxWidth: 300 }} />
                    <TextField label="Marca" name="marca" value={item.marca} onChange={handleChange} required fullWidth sx={{ maxWidth: 300 }} />
                    <TextField label="Tipo" name="tipo" value={item.tipo} onChange={handleChange} required fullWidth sx={{ maxWidth: 300 }} />
                    <TextField label="Precio" name="precio" type="number" value={item.precio} onChange={handleChange} required fullWidth sx={{ maxWidth: 150 }} />
                    
                    <Button type="submit" variant="contained" color="secondary" size="large">
                        + INSERTAR DATOS EN SQLITE
                    </Button>
                </Box>
            </Paper>

            {/* TABLA */}
            <Paper elevation={3} sx={{ p: 2 }}>
                <Typography variant="h6" gutterBottom color="primary.light">Inventario de Productos - SQLite</Typography>
                {tableData.length === 0 ? (
                    <Typography>No hay productos registrados en la base de datos.</Typography>
                ) : (
                    <TableContainer>
                        <Table aria-label="tabla de productos">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                                    <TableCell><strong>Acciones</strong></TableCell>
                                    <TableCell><strong>ID</strong></TableCell>
                                    <TableCell><strong>Nombre</strong></TableCell>
                                    <TableCell><strong>Marca</strong></TableCell>
                                    <TableCell><strong>Tipo</strong></TableCell>
                                    <TableCell align="right"><strong>Precio</strong></TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {tableData.map((row) => (
                                    <TableRow key={row.id} hover>
                                        <TableCell>
                                            <Button color="error" size="small" onClick={() => handleDelete(row.id!)}>
                                                <DeleteForeverIcon /> Eliminar
                                            </Button>
                                        </TableCell>
                                        <TableCell>{row.id}</TableCell>
                                        <TableCell>{row.nombre}</TableCell>
                                        <TableCell>{row.marca}</TableCell>
                                        <TableCell>
                                            <Chip label={row.tipo} color="primary" variant="outlined" size="small" />
                                        </TableCell>
                                        <TableCell align="right">{row.precio} €</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                )}
            </Paper>
        </Box>
    );
}