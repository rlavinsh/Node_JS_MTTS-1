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

// Update Complete Transaction
const updateTransaction = async (req, res) => {
  try {
    const { id } = req.params;

    const transaction = await transactionSchema.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Transaction updated successfully",
      data: transaction,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// update some fields

const patchTransaction = async (req, res) => {
  try {
    const { id } = req.params;

    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide at least one field to update",
      });
    }

    const transaction = await transactionSchema.findByIdAndUpdate(
      id,
      { $set: req.body },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Transaction updated successfully",
      data: transaction,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Transaction
const deleteTransaction = async (req, res) => {
  try {
    const { id } = req.params;

    const transaction = await transactionSchema.findByIdAndDelete(id);

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Transaction deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
module.exports = {
  addTransaction,
  getAllTransaction,
  getSingleTransaction,
  updateTransaction,
  patchTransaction,
  deleteTransaction,
};
