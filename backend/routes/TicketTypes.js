const express = require("express");
const router = express.Router();
const TicketType = require("../models/Ticket_type");

router.get("/", async (req, res) => {
    try {
        const ticketTypes = await TicketType.find();
        res.json(ticketTypes);
    } catch (err) {
        console.error("Tickettypes fetch error:", err);
        res.status(500).json({error: err.message});
    }
});

module.exports = router;