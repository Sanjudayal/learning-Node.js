// core module
const path = require("path");

// external modules
const express = require("express");

// local module
const rootDir = require("../utils/pathUtil");

const homeRouter = express.Router();

homeRouter.get("/", (req, res, next) => {
  res.sendFile(path.join(rootDir, "views", "home.html"));
});

module.exports = homeRouter;
