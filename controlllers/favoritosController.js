const { getListaFavoritos, addFavorito, deletarFavorito } = require("../services/favoritos");

function getFavoritosController(req, res) {// req = requisicao, res = resposta
    try { // o try serve para tratar erros
        const produtos = getListaFavoritos();
        res.send(produtos);

    } catch (error) { // O cath serve para tratar erros
        res.status(500);
        res.send(error.message); // Esse send vai enviar a msg de ERRO acima
    }
}
function postFavoritoController(req, res) {
    try {
        const id = req.params.id;
        addFavorito(id);
        res.status(201);
        res.send("Item adicionado aos favoritos");
    } catch (error) {
        res.status(500);
        res.send(error.message);
    }
}
function deleteFavoritoController(req, res) {
    try {
        const id = req.params.id;

        if (id && Number(id)) {
            deletarFavorito(id)
            res.send("Favorito deletado com sucesso");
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
    getFavoritosController,
    postFavoritoController,
    deleteFavoritoController
}
