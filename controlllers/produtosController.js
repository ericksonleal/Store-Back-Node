const { getListaProdutos, getProdutoPorID, getProdutoPorCategoria, getProdutoPorTermoBusca, addProduto, editarProduto, deletarProduto } = require("../services/produto");



// o controller serve para controlar as rotas e as funcoes

function getProdutos(req, res) {// req = requisicao, res = resposta
    try { // o try serve para tratar erros
        const produtos = getListaProdutos();
        res.send(produtos);

    } catch (error) { // O cath serve para tratar erros
        res.status(500);
        res.send(error.message); // Esse send vai enviar a msg de ERRO acima
    }
}
function getProduto(req, res) {
    try { 
        const id = req.params.id;
        const produto =  getProdutoPorID(id);

        if (id && Number(id)) {
            const produto = getProdutoPorID(id);
            res.send(produto);
        } else {
            res.status(422); // Error 422 Unprocessable Entity
            res.send("ID inválido");

        }
        if (!produto) {
            return res.status(404).json({ // status 404 = nao encontrado
                erro: "Erro 404 - Resultado não encontrado",
                detalhes: `O ID ${id} não existe no banco de dados`
            });
        }

        return res.status(200).json(produto);

    } catch (error) {
        return res.status(500).json({
            erro: "Erro interno no servidor",
            detalhes: error.message
        });
    }
}

function getProdutosPorCategoria(req, res) {
    try {
        const categoria = req.params.categoria; // ou req.query.categoria, depende da rota
        const produtos = getProdutoPorCategoria(categoria); // imagino que essa função retorne um array

        if (!produtos || produtos.length === 0) {
            return res.status(404).json({
                erro: "Erro 404 - Categoria não encontrada",
                detalhes: `Nenhum resultado encontrado para a categoria "${categoria}"`
            });
        }

        return res.status(200).json(produtos);
    } catch (error) {
        return res.status(500).json({
            erro: "Erro interno no servidor",
            detalhes: error.message
        });
    }
}

function getProdutosPorTermoBusca(req, res) {
    try {
        const termoBusca = req.params.termoBusca; 
        const produtos = getProdutoPorTermoBusca(termoBusca);

        if (!produtos || produtos.length === 0) {
            return res.status(404).json({
                erro: "Erro 404 - Termo não encontrado",
                detalhes: `Nenhum resultado encontrado para o termo "${termoBusca}"`
            });
        }
        return res.status(200).json(produtos);
    } catch (error) {
        return res.status(500).json({
            erro: "Erro interno no servidor AHHHH",
            detalhes: error.message
        });
    }
}

function postProduto(req, res) {
    try {
        const produtoNovo = req.body;
        if (req.body.nome && req.body.categoria && req.body.preco) {
            addProduto(produtoNovo)    
            res.status(201);
            res.send("Item adicionado com sucesso");
        }
        else if (!req.body.categoria) {
            res.status(422); // Error 422 Unprocessable Entity
            res.send("O campo 'categoria' é obrigatório");
        }
        else if (!req.body.preco) {
            res.status(422); // Error 422 Unprocessable Entity
            res.send("O campo 'preco' é obrigatório");
        } 
        else {
            res.status(422); // Error 422 Unprocessable Entity
            res.send("O campo 'nome' é obrigatório");
        } 
        
    } catch (error) {
        res.status(500);
        res.send(error.message);
    }
}

function patchProduto(req, res) {
    try {
        const id = req.params.id;
        if (id && Number(id)) {
            const body = req.body;
            
            editarProduto(body, id)
            res.send("Item modificado com sucesso");
        }   
        else {
            res.status(422); // Error 422 Unprocessable Entity
            res.send("ID inválido");
        }

    } catch (error) {
        res.status(500);
        res.send(error.message);
    }
}


function deleteProduto(req, res) {
    try {
        const id = req.params.id;

        if (id && Number(id)) {
            deletarProduto(id)
            res.send("Item deletado com sucesso");
        } else {
            res.status(422); // Error 422 Unprocessable Entity
            res.send("ID inválido");
        }

    } catch (error) {
        res.status(500);
        res.send(error.message);
    }
}


module.exports = {
    getProdutos,
    getProduto,
    getProdutosPorCategoria,
    getProdutosPorTermoBusca,
    postProduto,
    patchProduto,
    deleteProduto
}
/*
function getJogo(req, res) {
    try {
      //  const nomePopular= req.params.nomePopular; // TESTE
        const id= req.params.id; // req.params serve para pegar o id
        const jogo = getJogoPorID(id);
        res.send(jogo)
       // const jogo = jogos.find(jogo => jogo.id == id); 
        // ele vai procurar o jogo pelo id
    } catch (error) {
        res.status(500);
        res.send(error.message);
    }
}
*/