


const fs = require('fs'); // Este modulo serve para manipular/ler arquivos

// o readFileSync vai ler o arquivo e o
// o parse vai transformar o texto em um OBJETO/ARRAY
dados = JSON.parse(fs.readFileSync('jogos.json')); // Leitura de arquivos
novoJogo = {
    id: (dados.length + 1).toString(),
    nome: 'Novo Jogo ' + String(dados.length + 1), // PARA MESCLAR DOIS TEXTOS
    nomePopular: 'TESTE',
    categoria: 'TESTE',
    preco: 'R$ 99,00'
}
/*
    Estou criando uma nova lista com os dados da lista antiga e o novo jogo
    O #writeFileSync serve para escrever um arquivo, ou seja, criar a nova lista!
*/
fs.writeFileSync('jogos.json', JSON.stringify([...dados, novoJogo]));

// O #stringify serve para transformar um objeto(array) em uma string/texto
    

console.log(JSON.parse(fs.readFileSync('jogos.json')));

    // #JSON.parse para ver o resultado da leitura feita pelo #readFileSync
    // Ele transforma a string/texto em um objeto(array) ##(INVERSO DO #stringify)






//const path = require('path'); // Este modulo serve para manipular caminhos de arquivos