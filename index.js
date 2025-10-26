const express = require('express');
const app = express();
const PORT = 8000;

app.get('/', (req, res) => {
    res.send('Welcome Home');
});

app.get('/hello', (req, res) => {
    res.send('Hello from Express JS!');
});

app.get('/about', (req, res) => {
    res.send('Nama saya: Faiz Ramdhan');
});

app.get('/products', (req, res) => {
    const products = [
        { id: 1, name: 'Redlen Full Gloves', price: 178000 },
        { id: 2, name: 'Etherfil Half Gloves', price: 168000 },
        { id: 3, name: 'Cilen Keychain Wallet', price: 11800 }
    ];
    res.json(products);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});