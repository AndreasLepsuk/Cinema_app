const mongoose = require("mongoose");
require('dotenv').config();
const Movie = require("../models/Movie");
const Cinema = require("../models/Cinema");
const Show = require("../models/Show");
const TicketType = require("../models/Ticket_type");

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/cinema-db";

async function seed() {
    await mongoose.connect(MONGO_URI);
    console.log("connected");

    await Movie.deleteMany({});
    await Cinema.deleteMany({});
    await Show.deleteMany({});
    await TicketType.deleteMany({});

    const movies = await Movie.insertMany([
        {
            title: "Predator: Badlands",
            ageRestriction: "PG",
            description: "A young Predator outcast from his clan finds an unlikely ally on his journey in search of the ultimate adversary.",
            posterUrl: "https://images.markus.live/mcswebsites.blob.core.windows.net/1013/Event_9584/poster_xxlarge/Predator_Badlands_2592x3840.jpg?width=675&height=1000&format=jpg&quality=90",
            actors: ["Elle Fanning, Dimitrius Schuster-Koloamatangi"],
            director: "Dan Trachtenberg",
            genre: ["Action, Science Fiction, Horror, Adventure"],
            lengthMinutes: 107
        },
        {
            title: "The Running Man",
            ageRestriction: "PG13",
            description: "In a near-future society, The Running Man is the top-rated show on television—a deadly competition where contestants, known as Runners, must survive 30 days while being hunted by professional assassins, with every move broadcast to a bloodthirsty public and each day bringing a greater cash reward. Desperate to save his sick daughter, working-class Ben Richards (Glen Powell) is convinced by the show’s charming but ruthless producer, Dan Killian (Josh Brolin), to enter the game as a last resort. But Ben’s defiance, instincts, and grit turn him into an unexpected fan favorite—and a threat to the entire system. As ratings skyrocket, so does the danger, and Ben must outwit not just the Hunters, but a nation addicted to watching him fall.",
            posterUrl: "https://images.markus.live/mcswebsites.blob.core.windows.net/1013/Event_9644/poster_xxlarge/RunningMan_2592x3840.png?width=675&height=1000&format=jpg&quality=90",
            actors: ["Glenn powell, Josh Brolin, Michael Cera"],
            director: "Edgar Wright",
            genre: ["Action, Science Fiction, Thriller"],
            lengthMinutes: 133
        },
        {
            title: "Bugonia",
            ageRestriction: "14+",
            description: "Two conspiracy-obsessed young men kidnap the high-powered CEO of a major company, convinced that she is an alien intent on destroying planet Earth.",
            posterUrl: "https://images.markus.live/mcswebsites.blob.core.windows.net/1013/Event_9641/poster_xxlarge/Bugonia_2592x3840.jpg?width=675&height=1000&format=jpg&quality=90",
            actors: ["Emma Stone, Jesse Plemons, Alicia Silverstone"],
            director: "Yorgos Lanthimos",
            genre: ["Science Fiction, Black comedy"],
            lengthMinutes: 118
        }
    ]);

    const cinemas = await Cinema.insertMany([
        {
            name: "Apollo Solaris Tallinn",
            city: "Tallinn",
            address: "Estonia pst 9, 10143 Tallinn, Estonia"
        },
        {
            name: "Apollo Mustamäe Tallinn",
            city: "Tallinn",
            address: "A. H. Tammsaare tee 104a, 12918 Tallinn, Estonia"
        },
        {
            name: "Apollo Tartu",
            city: "Tartu",
            address: "Ringtee 75, 50105 Tartu, Estonia"
        }
    ]);

    const now = new Date();
    const shows = [];
    for (let m of movies) {
        shows.push({movie: m._id, cinema: cinemas[0]._id, startTime: new Date(now.getTime() + 1000 * 60 * 60 * 24)});
        shows.push({movie: m._id, cinema: cinemas[1]._id, startTime: new Date(now.getTime() + 1000 * 60 * 60 * 26)});
        shows.push({movie: m._id, cinema: cinemas[2]._id, startTime: new Date(now.getTime() + 1000 * 60 * 60 * 30)});
    }
    await Show.insertMany(shows);

    await TicketType.insertMany([
        {
            name: "Adult",
            description: "Standard ticket",
            priceExVat: 10,
            vatPercent: 20
        },
        {
            name: "Child",
            description: "Ticket for children aged 14 or less",
            priceExVat: 6,
            vatPercent: 20
        },
        {
            name: "Senior",
            description: "Ticket for people aged 60 or more",
            priceExVat: 8,
            vatPercent: 20
        }
    ]);

    console.log("Seeded DB");
    process.exit(0);
}

seed().catch(err => {console.error(err); process.exit(1);});