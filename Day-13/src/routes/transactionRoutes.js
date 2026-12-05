const express = require("express");

const router = express.Router();

const {
  addTransaction,
  getAllTransaction,
  getSingleTransaction,
  updateTransaction,
} = require("../controller/transactionController");

router.post("/", addTransaction);
router.get("/", getAllTransaction);
router.get("/:id", getSingleTransaction);
router.put("/:id", updateTransaction);

module.exports = router;
