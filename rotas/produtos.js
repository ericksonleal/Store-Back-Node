const { Router } = require("express");
const { getProdutos, getProduto, getProdutosPorCategoria, getProdutosPorTermoBusca, postProduto, patchProduto, deleteProduto } = require("../controlllers/produtosController");

const router = Router();

router.get('/', getProdutos); // getProdutos= (req, res)
router.get('/:id', getProduto);

router.get('/categoria/:categoria', getProdutosPorCategoria); // temos /genero/:genero que significa que vamos pegar o parametro da rota.
// o ":" serve para pegar o parametro da rota, como por exemplo o genero

router.get('/termoBusca/:termoBusca', getProdutosPorTermoBusca);

router.post('/', postProduto); // postProduto= (req, res)

router.patch('/:id', patchProduto); // patch serve para atualizar um item

router.delete('/:id', deleteProduto); // delete serve para deletar um item
module.exports = router;

//router.get('/jogos', jogosController.index);
//router.get('/jogos/:id', jogosController.show);
//router.post('/jogos', jogosController.store);
//.put('/jogos/:id', jogosController.update);
//router.delete('/jogos/:id', jogosController.destroy);

/* --------------- FORÇANDO ERRO PARA TESTES ------------------
router.get('/', (req, res) => {// req = requisicao, res = resposta
    try { // o try serve para tratar erros
        throw new Error("Deu ruim, boyzão"); 
        // O throw serve para forçar erros e testa-los
        res.send('Hello World! ROTA JOGOS');
    } catch (error) { // O cath serve para tratar erros
        console.log(error);
        res.status(500);
        res.send(error.message); // Esse send vai enviar a msg de ERRO acima
    }
})
    */