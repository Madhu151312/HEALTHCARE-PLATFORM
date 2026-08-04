const express = require("express");
const helmet = require("helmet");
const cors = require("cors");

const doctorRoutes = require("./routes/doctorRoutes");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use("/", doctorRoutes);

module.exports = app;
