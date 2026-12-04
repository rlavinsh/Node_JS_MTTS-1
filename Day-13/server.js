const express = require("express");
const connectToDb = require("./src/config/db");
const router = require("./src/routes/transactionRoutes");
const app = express();

app.use(express.json());

app.use("/api/transactions", router);

connectToDb();

app.listen(3000, () => {
  console.log("server running on port 3000");
});
