const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const hostRouter = express.Router();
const { getAddHome, postAddHome } = require("../controllers/homes");
hostRouter.get("/host/add-home", getAddHome);
hostRouter.use(bodyParser.urlencoded());
hostRouter.post("/host/add-home", postAddHome);

exports.hostRouter = hostRouter;
