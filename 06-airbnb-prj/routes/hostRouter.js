// core module
const path = require("path");

// external module
const express = require("express");

// local module
const rootDir = require("../utils/pathUtil");

const hostRouter = express.Router();

hostRouter.get("/add-home", (req, res, next) => {
  res.sendFile(path.join(rootDir, "views", "addHome.html"));
});

const registeredHomes = [];

hostRouter.post("/add-home", (req, res, next) => {
  console.log("registered home name", req.body, req.body.houseName);
  registeredHomes.push({ houseName: req.body.houseName });
  console.log(registeredHomes);
  res.sendFile(path.join(rootDir, "views", "addedHome.html"));
});

exports.hostRouter = hostRouter;
exports.registeredHomes = registeredHomes;
