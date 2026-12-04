const mongoose = require("mongoose");

async function connectToDb() {
  try {
    await mongoose.connect(`mongodb://localhost:27017/Expensedata`);
    console.log("Database connected");
  } catch (err) {
    console.log(err);
  }
}

module.exports = connectToDb;
