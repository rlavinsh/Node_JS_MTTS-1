const express = require("express");

const router = express.Router();

const { addTransaction } = require("../controller/transactionController");

router.get("/", (req, res) => {
  res.send("hello dosto");
});

router.post("/", addTransaction);

module.exports = router;
