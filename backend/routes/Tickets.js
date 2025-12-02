const express = require("express");
const router = express.Router();
const Ticket = require("../models/Ticket");

router.get('/', async (req, res) => {
    try {
        const {email} = req.query;
        if (!email) {
            return res.status(400).json({error: 'Email is required'});
        }

        const tickets = await Ticket.find({email}).populate('show').populate('ticketType');
        res.json({tickets});
    } catch(err) {
        console.error(err);
        res.status(500).json({error: 'Server error'})
    }
});

module.exports = router;