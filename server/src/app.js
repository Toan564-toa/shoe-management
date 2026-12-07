const express = require("express");
const cors = require("cors");
require("dotenv").config();
const shoeRoutes = require("./routers/shoes.router");

const app = express();
app.use(cors());
app.use(express.json());

app.use(`/api/shoes`, shoeRoutes);

module.exports = app;