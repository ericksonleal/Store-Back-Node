const { Router } = require("express");
const { getFavoritosController, postFavoritoController, deleteFavoritoController } = require("../controlllers/favoritosController");

const router = Router();

router.get("/", getFavoritosController);

router.post("/:id", postFavoritoController);

router.delete("/:id", deleteFavoritoController);

module.exports = router;