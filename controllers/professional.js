const mongodb = require("../db/connect");

const getData = async (req, res) => {
  const data = await mongodb.getDb().collection("user").find().toArray();

  res.setHeader("Content-Type", "application/json");
  res.status(200).json(data[0]);
};

module.exports = { getData };