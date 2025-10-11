const mongoose = require("mongoose");

const databaseConnection = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/bookstore");
    console.log("Database Connected");
  } catch (error) {
    console.error("Connection Failed:", error.message);
  }
};

module.exports = databaseConnection;
