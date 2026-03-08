const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.get("/", (req, res) => {
    res.send("API NodeJS đang chạy");
});

app.listen(5000, () => {
    console.log("Server chạy tại http://localhost:5000");
});