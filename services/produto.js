const fs = require('fs');
const { get } = require('http');

// AQUI NO CASO É UM SERVIÇO DE LEITURA DE ARQUIVO


function getListaProdutos() {
    return JSON.parse(fs.readFileSync('produtos.json'));    
}

function getProdutoPorID(id) {
    const produtos = JSON.parse(fs.readFileSync('produtos.json'));
    
    const produtoFiltrado =produtos.filter(produto => produto.id === id) [0]
    return produtoFiltrado
    
    
    //const jogos = getListaJogos();
    //return listaJogos.find(jogo => jogo.id == id);
}

function getProdutoPorCategoria(categoria) {
    const produtos = JSON.parse(fs.readFileSync('produtos.json'));
    
    const produtosFiltrados =produtos.filter(produto => 
        produto.categoria.toLowerCase() === categoria.toLowerCase()) 
    
    return produtosFiltrados
    
    
}

function getProdutoPorTermoBusca(termoBusca) {
    const produtos = JSON.parse(fs.readFileSync('produtos.json'));
    
    const produtosFiltrados = produtos.filter(produto => 
        produto.termoBusca.toLowerCase() === termoBusca.toLowerCase()) 
   
    
    return produtosFiltrados;
}


function addProduto(produtoNovo) {
    const produtos = JSON.parse(fs.readFileSync("produtos.json"));
    produtoNovo = {id: (produtos.length + 1).toString(), ...produtoNovo} // Adiciona um ID automaticamente ao novo produto

    const novaListaProdutos = [...produtos, produtoNovo];

    fs.writeFileSync("produtos.json", JSON.stringify(novaListaProdutos));
}

function editarProduto(modificacoes, id) {
    let produtosAtuais = JSON.parse(fs.readFileSync("produtos.json"));  // AQUI NO CASO é UM SERVIÇO DE LEITURA DE ARQUIVO
    const indiceModificado = produtosAtuais.findIndex(produto => produto.id === id) // aqui ele vai procurar o produto pelo id

    const conteudoModificado = { ...produtosAtuais[indiceModificado], ...modificacoes} // aqui ele vai copiar os dados atuais da lista
    // Temos produtosAtuais[indiceModificado] que são os dados atuais da lista
    // e o ...modificacoes que é o que foi modificado

    produtosAtuais[indiceModificado] = conteudoModificado; // aqui ele vai atualizar a lista

    fs.writeFileSync("produtos.json", JSON.stringify(produtosAtuais))

}

function deletarProduto(id) {
    const produtos = JSON.parse(fs.readFileSync("produtos.json"));
    const produtosFiltrados = produtos.filter(produto => produto.id !== id); 
    // aqui ele vai filtrar os jogos pelo id
    /* #### "jogos.filter(jogo => jogo.id !== id);" vai criar uma nova lista -
       #### - com os jogos que nao tem o id igual ao id que foi passado. */
   fs.writeFileSync("produtos.json", JSON.stringify(produtosFiltrados)); 
   // aqui ele vai criar uma nova lista
   // e vai transforma o ARRAY de objetos em texto JSON
}


module.exports = {
    getListaProdutos,
    getProdutoPorID,
    getProdutoPorCategoria,
    getProdutoPorTermoBusca,
    addProduto,
    editarProduto,
    deletarProduto
}