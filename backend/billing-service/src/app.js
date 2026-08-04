const express = require("express");
const helmet = require("helmet");
const cors = require("cors");

const billingRoutes = require("./routes/billingRoutes");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use("/", billingRoutes);

module.exports = app;
