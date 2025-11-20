const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
    title: {type: String, required: true},
    ageRestriction: {type: String},
    description: {type: String},
    posterUrl: {type: String},
    actors: [String],
    director: String,
    genre: [String],
    lengthMinutes: Number,
}, {timestamps: true});

module.exports = mongoose.model("Movie", movieSchema);