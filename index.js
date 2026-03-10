require("dotenv").config();

const express = require("express");
const { connectDB } = require("./db.js");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes.js");

//MiddleWare
const app = express();
app.use(express.json());

app.use(
    cors({
        origin: "http://localhost:5173",
    })
);

// Connect DB
connectDB();

app.use("/api/auth", authRoutes);

// Always at bottom
app.listen(5000, () => {
    console.log("Server started on port 5000");
});
