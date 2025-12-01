const express = require("express");

const app = express();

app.use("/test", (req, res) => {
  res.send("Hello from express server");
});

app.use("/", (req, res) => {
  res.send("Hello from dashboard  now update by refresh ");
});
app.use("/hello", (req, res) => {
  res.send("Hello hello hello");
});
app.listen(7777, () => {
  console.log("server is running successfully on port 7777...");
});
