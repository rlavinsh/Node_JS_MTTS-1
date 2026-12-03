const express = require("express");
const connectToDb = require("./db");
const app = express();

connectToDb();

app.listen(3000, () => {
  console.log("server running on port 3000");
});
