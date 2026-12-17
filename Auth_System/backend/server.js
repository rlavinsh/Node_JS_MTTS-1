require("dotenv").config();
const express = require("express");
const app = express();
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const PORT = process.env.PORT || 5001;

app.use(express.json());

app.use("/api/auth", authRoutes);

const start = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log("server running on port", PORT);
    });
  } catch (error) {
    console.log("something went wrong", error);
  }
};

start();
