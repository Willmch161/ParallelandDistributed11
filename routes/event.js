const router = require("express").Router();
const controller = require("../controllers/eventController");

router.get("/search", controller.searchEvents);
router.get("/favorites", controller.getFavorites);
router.post("/favorite", controller.addFavorite);

module.exports = router;