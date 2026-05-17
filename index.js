require("dotenv").config();

const express = require("express");
const { connectDB } = require("./db.js");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes.js");
const userRoutes = require("./routes/userRoutes.js");
const notesRoute = require("./routes/notesRoute.js");

//MiddleWare
const app = express();
app.use(express.json());

app.use(
    cors({
        origin: [
            "http://localhost:5173",
            "http://localhost:5174",
            process.env.FRONTEND_URL
        ],
        methods: ["GET", "PUT", "DELETE", "POST", "PATCH"]
    }),
);

// Connect DB
connectDB();

app.use((req, res, next) => {
    console.log("---- API HIT ----");
    console.log("Method:", req.method, req.url);
    console.log("-----------------");
    next();
});

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/notes", notesRoute);

// Always at bottom
app.listen(process.env.PORT || 5000, () => {
    console.log("Server started on port 5000");
});
