const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    mongoose.connect("mongodb://127.0.0.1:27017");
    console.log("Database connected Successfully");
  } catch (error) {
    console.log("DB connection failed", error);
    process.exit(1);
  }
};

module.exports = connectDB;
