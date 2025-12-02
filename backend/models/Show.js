const mongoose = require("mongoose");

require("../models/Cinema")
require("../models/Movie")

const showSchema = new mongoose.Schema({
    movie: {type: mongoose.Schema.Types.ObjectId, ref: "Movie", required: true},
    cinema: {type: mongoose.Schema.Types.ObjectId, ref: "Cinema", required: true},
    startTime: {type: Date, required: true},
});

module.exports = mongoose.model("Show", showSchema);