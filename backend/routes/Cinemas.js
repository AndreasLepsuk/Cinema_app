const express = require("express");
const router = express.Router();
const Cinema = require("../models/Cinema");

router.get('/', async (req, res) => {
    try {
        const filter = {};
        if (req.query.city) filter.city = req.query.city;
        if (req.query.name) filter.name = new RegExp(req.query.name, 'i');
        const cinemas = await Cinema.find(filter);
        res.json(cinemas);
    } catch (err) {
        res.status(500).json({error: err.message});
    }
});

module.exports = router;