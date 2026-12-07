// core module
const path = require("path");

// external module
const express = require("express");

// local module
const rootDir = require("../utils/pathUtil");

const contactUsRouter = express.Router();

contactUsRouter.get("/contact-us", (req, res, next) => {
  res.sendFile(path.join(rootDir, "views", "contact.html"));
});

contactUsRouter.post("/contact-us", (req, res, next) => {
  console.log(req.body);
  res.sendFile(path.join(rootDir, "views", "contactSucess.html"));
});

module.exports = contactUsRouter;
