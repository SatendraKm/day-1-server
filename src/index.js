const express = require("express");
require("dotenv").config();
const connectDB = require("./config/mongo");
const app = express();
app.use(express.json());
// app.use(cors)

app.get("/", (req, res) => {
  res.send("Server is alive!");
});

PORT = process.env.PORT;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server failed to start:", error);
  }
};

startServer();
