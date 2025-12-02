const express = require("express");
const router = express.Router();
const Show = require("../models/Show");

router.get('/movie/:movieId', async (req, res) => {
  try {
    const { city } = req.query;
    const query = { movie: req.params.movieId };

    let shows = await Show.find(query).populate("cinema").populate("movie");

    if (city) {
      shows = shows.filter(s => s.cinema && s.cinema.city === city);
    }

    res.json(shows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
    try {
        const show = await Show.findById(req.params.id).populate("cinema").populate("movie");

        if (!show) return res.satatus(404).json({error: "Show not found"});

        res.json(show)
    } catch (err) {
        res.status(500).json({error: err.message})
    }
});

module.exports = router;