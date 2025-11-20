const mongoose = require("mongoose");

const ticketTypeSchema = new mongoose.Schema({
    name: String,
    description: String,
    priceExVat: Number,
    vatPercent: {type: Number, default: 20},
});

module.exports = mongoose.model("TicketType", ticketTypeSchema);