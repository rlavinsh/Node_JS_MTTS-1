const express = require("express");

const router = express.Router();

const {
  addTransaction,
  getAllTransaction,
  getSingleTransaction,
  updateTransaction,
  patchTransaction,
  deleteTransaction,
} = require("../controller/transactionController");

router.post("/", addTransaction);
router.get("/", getAllTransaction);
router.get("/:id", getSingleTransaction);
router.put("/:id", updateTransaction);
router.patch("/:id", patchTransaction);
router.delete("/:id", deleteTransaction);
module.exports = router;
