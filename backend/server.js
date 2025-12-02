const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const movieRoutes = require("./routes/Movies")
const showRoutes = require("./routes/Shows")
const ttRoutes = require("./routes/TicketTypes")
const purchaseRoutes = require("./routes/Purchase")
const ticketRoutes = require("./routes/Tickets")

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.error("MongoDB connection error:", err));

app.get('/', (req, res) => res.send("Cinema API is running"));

app.use("/api/movies", movieRoutes);
app.use("/api/shows", showRoutes);
app.use("/api/tickettypes", ttRoutes);
app.use("/api", purchaseRoutes);
app.use("/api/tickets", ticketRoutes)


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));