const axios = require("axios");
const config = require("../config/api");

async function searchEvents(keyword, city) {
    try {
        const response = await axios.get(
            `${config.BASE_URL}/events.json`, {
                params: {
                    apikey: config.API_KEY,
                    keyword: keyword,
                    city: city
                }
            }
        );

        if (
            response.data &&
            response.data._embedded &&
            response.data._embedded.events
        ) {
            return response.data._embedded.events;
        }

        return [];
    } catch (error) {
        console.error(error.message);
        return [];
    }
}

module.exports = { searchEvents };