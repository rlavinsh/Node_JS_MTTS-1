const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    amount: {
      type: Number,
      required: true,
      trim: true,
    },

    // date: {
    //   type: Date,
    //   date: Date.now(),
    // },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("transactionSchema", transactionSchema);
