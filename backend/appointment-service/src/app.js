const express = require("express");
const helmet = require("helmet");
const cors = require("cors");

const appointmentRoutes = require("./routes/appointmentRoutes");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use("/", appointmentRoutes);

module.exports = app;
