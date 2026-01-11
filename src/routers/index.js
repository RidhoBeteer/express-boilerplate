const express = require("express");

const subRoutes = require("./subRoutes");
const Router = express.Router();

Router.use("/endpoint", subRoutes);

module.exports = Router;
