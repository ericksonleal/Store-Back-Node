const express = require('express'); //Função que cria o servidor
const cors = require('cors');
const rotaProdutos = require('./rotas/produtos');
const rotaFavoritos = require('./rotas/favoritos');

const app = express(); //Colocamos a funcao express na CONST app
const port = 8000;

app.use(cors()); // libera acesso de qualquer origem (para estudo está ótimo)
app.use(express.json());


app.use('/produtos', rotaProdutos)
app.use('/favoritos', rotaFavoritos)




app.listen(port, () => { //Ouvindo a porta. O "listen" escuta a porta
    console.log(`Servidor rodando na porta e escutando na porta ${port}`);
});