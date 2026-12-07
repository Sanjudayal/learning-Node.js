// core modules
const path = require("path");

// external modules
const express = require("express");

// local modules
const homeRouter = require("./routes/homeRouter");
const contactUsRouter = require("./routes/contactUsRouter");
const rootDir = require("./utils/pathUtil");

const app = express();

app.use(express.urlencoded());

app.use(homeRouter);
app.use(contactUsRouter);

app.use((req, res, next) => {
  res.status(404).sendFile(path.join(rootDir, "views", "errorPage.html"));
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`server running on address http://localhost:${PORT}`);
});
