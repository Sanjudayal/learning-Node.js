// external modules
const express = require("express");

// local module
const submitHandler = require("./user");

const { URLSearchParams } = require("url");

const app = express();

app.use((req, res, next) => {
  console.log("first middleware");
  next();
});

app.use((req, res, next) => {
  console.log("second middleware");
  res.send("<P>Hello World</p>");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`server running on address http://localhost:${PORT}`);
});
