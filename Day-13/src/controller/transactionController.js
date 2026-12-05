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

const getAllTransaction = async (req, res) => {
  try {
    const allTransactions = await transactionSchema.find();

    return res.status(200).json({
      success: true,
      count: allTransactions.length,
      data: allTransactions,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const getSingleTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    // console.log("my id", id);

    const transaction = await transactionSchema.findOne({ _id: id });

    if (!transaction) {
      return res.status(400).json({
        success: false,
        message: "transaction not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: transaction,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const updateTransaction = async (req, res) => {
  const { id } = req.params;

  const updateTransaction = await transactionSchema.findByIdAndUpdate(
    id,
    req.body,
    { new: true, runValidators: true },
  );

  return res.status(200).json({
    success: true,
    data: updateTransaction,
  });
};

module.exports = {
  addTransaction,
  getAllTransaction,
  getSingleTransaction,
  updateTransaction,
};
