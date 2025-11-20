const express = require("express");
const router = express.Router();
const Ticket = require("../models/Ticket");
const TicketType = require("../models/Ticket_type")
const Show = require("../models/Show");
const Movie = require("../models/Movie");
const Cinema = require("../models/Cinema");

router.get('/', async (req, res) => {
    try {
        const {showId, ticketTypeId, quantity = 1, email} = req.body;
        if (!showingId || !ticketTypeId || email) return res.status(400).json({error: "Missing data"});

        const show = await Show.findById(showId).populate("movie").populate("cinema");
        const ticketType = await TicketType.findById(ticketTypeId);
        if (!show || !ticketType) return res.status(404).json({error: "Show or Ticket type not found"});

        const ticket = new Ticket({
            show: show._id,
            ticketType: ticketType._id,
            quantity,
            email,
            snapshot: {
                movieTitle: show.movie.title,
                cinemaName: show.cinema.name,
                startTime: show.startTime,
                priceExVat: ticketType.priceExVat,
                vatPercent: ticketType.vatPercent,
                ticketTypeName: ticketType.name,
            }
        });

        await ticket.save();

        const priceExVatTotal = ticketType.priceExVat * quantity;
        const vatAmount = priceExVatTotal * (ticketType.vatPercent / 100);
        const totalWithVat = priceExVatTotal + vatAmount;

        res.json({success: true, ticketId: ticket._id, summary: {
            movieTitle: ticket.snapshot.movieTitle,
            cinemaName: ticket.snapshot.cinemaName,
            startTime: ticket.snapshot.startTime,
            ticketType: ticket.snapshot.TicketTypeName,
            quantity,
            priceExVatTotal,
            vatPercent,
            totalWithVat,
        }});
    } catch (err) {
        console.error(err);
        res.status(500).json({error: err.message});
    }
})

module.exports = router;