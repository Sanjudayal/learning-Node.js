// core modules
const path = require("path");

// external modules
const express = require("express");

// local modules
// const rootDir = require("../utils/pathUtil");
const { registeredHomes } = require("./hostRouter");

const userRouter = express.Router();

userRouter.get("/", (req, res, next) => {
  console.log(registeredHomes);
  res.render("home", { registeredHomes });
});

exports.userRouter = userRouter;
