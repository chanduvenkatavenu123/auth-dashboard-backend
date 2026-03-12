require("dotenv").config();

const express = require("express");
const { connectDB } = require("./db.js");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes.js");
const userRoutes = require("./routes/userRoutes.js");

//MiddleWare
const app = express();
app.use(express.json());

app.use(
    cors({
        origin: [
            "http://localhost:5173",
            "http://localhost:5174",
        ],
    }),
);

// Connect DB
connectDB();

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);

// Always at bottom
app.listen(5000, () => {
    console.log("Server started on port 5000");
});
