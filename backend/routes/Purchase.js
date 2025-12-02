const express = require("express");
const router = express.Router();
const Ticket = require("../models/Ticket");
const TicketType = require("../models/Ticket_type")
const Show = require("../models/Show");
const Movie = require("../models/Movie");
const Cinema = require("../models/Cinema");

router.post('/purchase', async (req, res) => {
    try {
        const { showId, tickets, email } = req.body;
        if (!showId || !tickets || !email) return res.status(400).json({ error: "Missing data" });

        const show = await Show.findById(showId).populate("movie").populate("cinema");
        if (!show) return res.status(404).json({ error: "Show not found" });

        const summaries = [];

        for (const [ticketTypeId, quantity] of Object.entries(tickets)) {
            if (quantity <= 0) continue;

        const ticketType = await TicketType.findById(ticketTypeId);
        if (!ticketType) continue;

        const priceExVatPerTicket = ticketType.priceExVat;
        const vatAmountPerTicket = priceExVatPerTicket * (ticketType.vatPercent / 100);
        const totalWithVatPerTicket = priceExVatPerTicket + vatAmountPerTicket;

        for (let i = 0; i < quantity; i++) {
            const ticket = new Ticket({
                show: show._id,
                ticketType: ticketType._id,
                quantity: 1,
                email,
                snapShot: {
                    movieTitle: show.movie.title,
                    cinemaName: show.cinema.name,
                    startTime: show.startTime,
                    priceExVat: priceExVatPerTicket,
                    vatPercent: ticketType.vatPercent,
                    totalWithVat: totalWithVatPerTicket,
                    ticketTypeName: ticketType.name,
                }
            });

            await ticket.save();
        }

        const priceExVatTotal = priceExVatPerTicket * quantity;
        const totalWithVat = totalWithVatPerTicket * quantity;

        summaries.push({
            ticketType: ticketType.name,
            quantity,
            priceExVatTotal,
            vatPercent: ticketType.vatPercent,
            totalWithVat
        });
        }

        res.json({ success: true, tickets: summaries });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;