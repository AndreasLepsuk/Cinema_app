const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema({
    show: {type: mongoose.Schema.Types.ObjectId, ref: "Show"},
    ticketType: {type: mongoose.Schema.Types.ObjectId, ref: "TicketType"},
    quantity: {type: Number, default: 1},
    email: String,
    purchasedAt: {type: Date, default: 1},
    snapShot: {
        movieTitle: String,
        cinemaName: String,
        startTime: Date,
        priceExVat: Number,
        vatPercent: Number,
        totalWithVat: Number,
        ticketTypeName: String,
    }
});

module.exports = mongoose.model("Ticket", ticketSchema);