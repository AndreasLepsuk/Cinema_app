const express = require("express");
const router = express.Router();
const Show = require("../models/Show");

router.get('/', async (req, res) => {
    try {
        const {movieId, city} = req.query;
        let query = {};
        if (movieId) query.movie = movieId;
        if (city) {
            const show = await Show.find(query).populate("cinema").populate("movie");
            const filtered = show.filter(s => s.cinema && s.cinema.city === city);
            return res.json(filtered);
        }

        const show = await Show.find(query).populate("cinema").populate("movie");
        res.json(show);
    } catch (err) {
        res.status(500).json({error: err.message});
    }
});

module.exports = router;