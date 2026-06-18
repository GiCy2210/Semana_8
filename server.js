const express = require('express');
const app = express();

const PORT = 3000;

let database = [{ id: 0, name: "Giovane", email: "giovanemicael80@gmail.com" }];
let nextId = 1;

// Correção: app.use é uma função, não uma propriedade
app.use(express.json());

// GET: Listar todos
app.get('/usuario', (req, res) => {
    res.json(database);
});

// GET: Buscar por ID
app.get('/usuario/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const user = database.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({ message: 'Usuário não encontrado' });
    }
    res.json(user);
});

// POST: Criar novo
app.post('/usuario', (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ message: 'Nome e email são obrigatórios' });
    }

    const newUser = { id: nextId++, name, email };
    database.push(newUser);
    res.status(201).json(newUser);
});

// PUT: Atualizar usuário (substitui o app.push inexistente)
app.put('/usuario/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, email } = req.body;
    const index = database.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'Usuário não encontrado' });
    }

    database[index] = { id, name: name || database[index].name, email: email || database[index].email };
    res.json(database[index]);
});

// DELETE: Remover usuário
app.delete('/usuario/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = database.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'Usuário não encontrado' });
    }

    database.splice(index, 1);
    res.status(204).send(); // 204 significa sucesso sem conteúdo
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});