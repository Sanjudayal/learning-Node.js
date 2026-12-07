const express = require("express");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.urlencoded());

app.use((req, res, next) => {
  console.log("first dummy middleware", req.url, req.method);
  next();
});

app.use((req, res, next) => {
  console.log("second dummy middleware", req.url, req.method);
  next();
});

// app.use((req, res, next) => {
//   console.log("third middle ware", req.url, req.method);
//   res.send("<p> output form third dummy middleware</p>");
// });

app.get("/", (req, res, next) => {
  console.log("handling / for GET", req.url, req.method);
  res.send(`<h1> welcome to the world </h1>
  <a href="contact-us">contact us</a>
    `);
});

app.get("/contact-us", (req, res, next) => {
  console.log("handling /contact-us for GET", req.url, req.method);
  res.send(`<h1> fill your detais here </h1>
    <form action = '/contact-us' method = "POST">
    <input type="text" name = "name" placeholder= "Enter your Name"/>
    <input type = "email" name = "email" placeholder="enter your email" />
    <input type = "submit" />
    </form>
    `);
});

app.post("/contact-us", (req, res, next) => {
  console.log(
    "hadling /contact-us for POST req",
    req.url,
    req.method,
    req.body,
  );
  res.send("<h1>we will contact you shortly</h1>");

});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`server running on address http://localhost:${PORT}`);
});
