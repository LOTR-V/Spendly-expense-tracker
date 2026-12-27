const mongoose = require("mongoose");

async function connectDB(uri) {
  if (!uri) {
    throw new Error("MONGODB_URI is missing in environment variables");
  }
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Database Connected");
}

module.exports = connectDB;