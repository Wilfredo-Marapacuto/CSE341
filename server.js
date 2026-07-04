const express = require("express");
const mongodb = require("./db/connect");
const professionalRoutes = require("./routes/professional");

const app = express();
const PORT = process.env.PORT || 8080;

app
  .use(express.json())
  .use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    next();
  })
  .use("/professional", professionalRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to CSE 341!");
});

mongodb
  .initDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Connected to DB and listening on ${PORT}`);
    });
  })
  .catch((err) => {
    console.error(err);
  });