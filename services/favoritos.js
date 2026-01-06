const fs = require('fs');
const { get } = require('http');

// AQUI NO CASO É UM SERVIÇO DE LEITURA DE ARQUIVO


function getListaFavoritos() {
    return JSON.parse(fs.readFileSync('favoritos.json'))  
    //vai ler o arquivo favoritos.json e transformar em objeto/array
}

function deletarFavorito(id) {
    const favoritosAtuais = JSON.parse(fs.readFileSync("favoritos.json"))
    // AQUI NO CASO é UM SERVIÇO DE LEITURA DE ARQUIVO

    const novaListaFavoritos = favoritosAtuais.filter(favorito => favorito.id !== id)
    // aqui ele vai filtrar o favorito pelo id e criar uma nova lista sem o id deletado

    fs.writeFileSync("favoritos.json", JSON.stringify(novaListaFavoritos))
    // Aqui ele vai criar uma nova lista
}

function addFavorito(id) {
    const produtos = JSON.parse(fs.readFileSync("produtos.json"));
    const favoritosAtuais = JSON.parse(fs.readFileSync("favoritos.json"))

    const favoritoAdicionado = produtos.find(produto => produto.id === id)
    const novaListaFavoritos = [...favoritosAtuais, favoritoAdicionado]
    // os "..." servem para copiar os itens do array favoritosAtuais
    //  e adicionar o novo favoritoAdicionado
    // Ele pega todos os itens da lista e adiciona o novo item no final da lista

    fs.writeFileSync("favoritos.json", JSON.stringify(novaListaFavoritos));


}


module.exports = {
    getListaFavoritos,
    deletarFavorito,
    addFavorito
}
