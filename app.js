const mysql = require('mysql2');

const connection = mysql.createConnection({

host: 'localhost', // seu host (geralmente localhost)

user: 'root', // seu usuário MySQL

password: 'Amorim#2210', // sua senha MySQL (se houver)

database: 'bancoProduto' // Apenas para testar (pode ser 'mysql' ou outro existente)

});

connection.connect(err => {

if (err) {

console.error('❌ Erro ao conectar no MySQL:', err.message);

return;

}

console.log('✅ Conexão com MySQL estabelecida com sucesso!');

 

});


const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {

res.sendFile(path.join(__dirname, 'public', 'index.html'));

});


app.post('/salvar', (req, res) => {

const { nomeProduto, preco, descricao_Produto } = req.body;

const sql = 'INSERT INTO produto (nomeProduto, preco, descricao_Produto) VALUES (?, ?, ?)';

connection.query(sql, [nomeProduto, preco, descricao_Produto], (err) => {

if (err) {

console.error('Erro ao inserir dados:', err.message);

return res.send('❌ Erro ao salvar no banco.');

}

res.send('✅ Dados salvos com sucesso!');

});

});


app.listen(1009, () => console.log('Servidor rodando em http://localhost:1009'));

//use o comando node app.js para iniciar o servidor
//preencha os dados do formulário que é o index.html