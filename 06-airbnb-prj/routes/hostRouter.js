const express = require("express");
const hostRouter = express.Router();

hostRouter.get("/add-home", (req, res, next) => {
  res.send(`
    <h1> register your home</h1>
    <form action="/host/add-home" method = "POST">
    <input type="text" name="houseName" placeholder="Enter the name of your house" />
    <input type ="submit" />
    </form>
    `);
});

hostRouter.post("/add-home", (req, res, next) => {
  console.log(req.body);
  res.send(`
    <h1> home resigtered succesfully</h1>
    <a href="/">Go To Home</a>
    `);
});

module.exports = hostRouter;