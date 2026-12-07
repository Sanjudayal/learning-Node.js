// external modules
const express = require("express");

// local modules
const userRouter = require("./routes/userRouter");
const hostRouter = require("./routes/hostRouter");

const app = express();

app.use(express.urlencoded());

app.use(userRouter);

app.use("/host", hostRouter);

app.use((req, res, next) => {
  res.status(404).send(`<h4> are bhai aisa koi page to exist hi nahi karta</h4> 
      <a href="/">home</a>`);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`server running at http://localhost:${PORT}/`);
});
