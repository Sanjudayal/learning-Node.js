// external modules
const express = require("express");

// local module
const submitHandler = require("./user");

const { URLSearchParams } = require("url");

const app = express();

app.get("/", (req, res, next) => {
  console.log("came froom first middleware");
  next();
});

app.post("/submit-details", (req, res, next) => {
  console.log("submit details", req.url, req.method);
  res.send("<p>Welcome to submit details page</p>");
});

app.use("/", (req, res, next) => {
  console.log("came from another middleware", req.url);
  res.send("<P> another middleware </p>");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`server running on address http://localhost:${PORT}`);
});
