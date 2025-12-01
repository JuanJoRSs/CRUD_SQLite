const express = require('express');
const cors = require('cors');
const login = require('./services/login');
const items = require('./services/items');

const app = express();
app.use(express.json());
app.use(cors());

app.get('/login', async (req, res) => res.json(await login.getUserData(req.query.user, req.query.password)));
app.get('/getItems', async (req, res) => res.json(await items.getData()));
app.post('/addItem', async (req, res) => res.json(await items.insertData(req)));
app.delete('/deleteItem', async (req, res) => res.json(await items.deleteData(req)));

app.listen(3030, () => console.log('API en puerto 3030'));