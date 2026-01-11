const express = require("express");

const subController = require("../controllers/subController");
const Router = express.Router();

Router.get("/", subController.getMethod);

module.exports = Router;
