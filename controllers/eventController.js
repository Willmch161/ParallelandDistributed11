const eventService = require("../services/eventService");
const fs = require("fs");

const FAVORITE_PATH = "data/favorites.json";

exports.searchEvents = async(req, res) => {
    const { keyword, city } = req.query;
    const events = await eventService.searchEvents(keyword, city);
    res.render("results", { events });
};

exports.getFavorites = (req, res) => {
    const favorites = JSON.parse(fs.readFileSync(FAVORITE_PATH));
    res.render("favorites", { favorites });
};

exports.addFavorite = (req, res) => {
    const favorites = JSON.parse(fs.readFileSync(FAVORITE_PATH));
    favorites.push(req.body);
    fs.writeFileSync(FAVORITE_PATH, JSON.stringify(favorites, null, 2));
    res.redirect("/events/favorites");
};