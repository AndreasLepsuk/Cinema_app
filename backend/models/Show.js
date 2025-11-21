const mongoose = require("mongoose");

const showSchema = new mongoose.Schema({
    movie: {type: mongoose.Schema.Types.ObjectId, ref: "Movie", required: true},
    cinema: {type: mongoose.Schema.Types.ObjectId, ref: "Cinema", require: true},
    startTime: {type: Date, required: true},
});

module.exports = mongoose.model("Show", showSchema);