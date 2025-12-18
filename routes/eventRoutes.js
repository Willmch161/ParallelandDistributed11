const express = require("express");
const router = express.Router();
const eventController = require("../controllers/eventController");

router.get("/search", eventController.searchEvents);
router.post("/favorite", eventController.addFavorite);
router.get("/favorites", eventController.getFavorites);

module.exports = router;