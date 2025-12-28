const express = require("express");
const path = require("path");
const app = express();
const userRouter = require("./routes/userRouter");
const { hostRouter } = require("./routes/hostRouter");
const errorController = require("./controllers/error");
 const { mongoConnect } = require("./utils/database");

app.use(userRouter);
app.use(hostRouter);
app.set("view engine", "ejs");
app.set("views", "views");
app.use("/", errorController.errors);
mongoConnect().then(() => {
  app.listen(8080, () => {
    console.log("Server started at 8080 after MongoDB connection!");
  });
});