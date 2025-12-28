const express = require("express");
const path = require("path");
const Home = require("../models/home");
const {getHomeDetails}=require('../controllers/homeDetails');
 const userRouter = express.Router();
 userRouter.get("/", (req, res, next) => {
  Home.fetchAll((homes) => {
    res.render("Home", { homes });
  });
});
userRouter.get("/home-list/:homeId", getHomeDetails);
module.exports = userRouter;
