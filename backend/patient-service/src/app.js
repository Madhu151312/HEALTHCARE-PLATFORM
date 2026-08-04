const express = require("express");
const helmet = require("helmet");
const cors = require("cors");

const patientRoutes = require("./routes/patientRoutes");

const app = express();

app.use(helmet());
app.use(cors());

app.use(express.json());

app.use("/", patientRoutes);

module.exports = app;
