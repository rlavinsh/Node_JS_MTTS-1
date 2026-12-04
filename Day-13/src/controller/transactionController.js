const transactionSchema = require("../models/TransactionSchema");

const addTransaction = async (req, res) => {
  //Logic
  try {
    const { title, description, category, amount } = req.body;

    console.log(title, description, category, amount);

    if (!title || !description || !category || !amount) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const newTransaction = await transactionSchema.create({
      title,
      description,
      category,
      amount,
    });

    return res.status(201).json({
      success: true,
      data: newTransaction,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = { addTransaction };
