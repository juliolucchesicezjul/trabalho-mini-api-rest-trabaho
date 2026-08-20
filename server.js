const express = require('express');
const fs = require('fs');

const app = express();
const ARQ = 'dados.json';

app.use(express.json());

const ler = () => JSON.parse(fs.readFileSync(ARQ, 'utf-8'));
const salvar = (d) => fs.writeFileSync(ARQ, JSON.stringify(d, null, 2));

app.get('/status', (req, res) => {
    return res.status(200).json({ status: 'ok' });
});

app.get('/itens', (req, res) => {
    return res.status(200).json(ler());
});

app.get('/itens/:id', (req, res) => {
    const id = Number(req.params.id);
    const itens = ler();
    const item = itens.find((elemento) => elemento.id === id);

    if (!item) {
        return res.status(404).json({ mensagem: 'Item não encontrado' });
    }

    return res.status(200).json(item);
});

app.post('/itens', (req, res) => {
    const itens = ler();
    const novo = { id: Date.now(), ...req.body };
    itens.push(novo);
    salvar(itens);
    return res.status(201).json(novo);
});

app.put('/itens/:id', (req, res) => {
    const id = Number(req.params.id);
    const itens = ler();
    const index = itens.findIndex((elemento) => elemento.id === id);

    if (index === -1) {
        return res.status(404).json({ mensagem: 'Item não encontrado' });
    }

    const itemAtualizado = { ...itens[index], ...req.body, id };
    itens[index] = itemAtualizado;
    salvar(itens);

    return res.status(200).json(itemAtualizado);
});

app.delete('/itens/:id', (req, res) => {
    const id = Number(req.params.id);
    const itens = ler();
    const index = itens.findIndex((elemento) => elemento.id === id);

    if (index === -1) {
        return res.status(404).json({ mensagem: 'Item não encontrado' });
    }

    const [itemRemovido] = itens.splice(index, 1);
    salvar(itens);

    return res.status(200).json({ mensagem: 'Item removido com sucesso', item: itemRemovido });
});

app.listen(3000, () => {
    console.log('http://localhost:3000');
});