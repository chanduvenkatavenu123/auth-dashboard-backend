const { client } = require("../db.js");
const bcrypt = require("bcrypt");

const signupUser = async (req, res) => {

    try {
        const { email, password, name } = req.body;

        if (!email || !password || !name) {
            return res.status(400).json({
                message: "All fields are required.",
            });
        };

        const db = client.db(process.env.DB_NAME);

        const userCollection = db.collection("users");

        const userExist = await userCollection.findOne({ email });

        if (userExist) {
            return res.status(409).json({
                message: "User Already Exists with this mail.",
            });
        };

        const hashedPassword = await bcrypt.hash(password, 10);

        // console.log("Hashed Password", hashedPassword);

        const response = await userCollection.insertOne({
            name,
            email,
            hashedPassword,
            createdAt: new Date(),
        });

        console.log("User Created", response);

        return res.status(201).json({
            message: "User Created Successfully.",
            _id: response?.insertedId,
        });

    } catch (err) {
        return res.status(500).json({
            message: "Sign-Up failed.",
            error: err?.message,
        })
    }
};

const loginUser = async (req, res) => {
    try {

        const { email, password } = req.body;

        if (!email) {
            return res.status(400).json({
                message: "Email is required."
            });
        };

        if (!password) {
            return res.status(500).json({
                message: "Password is required."
            });
        };

        const db = client.db(process.env.DB_NAME);

        const userCollection = db.collection("users");

        const userExist = await userCollection.findOne({ email });

        if (!userExist) {
            return res.status(404).json({
                message: "User not found with this mail.",
            });
        };

        const isPasswordMatch = await bcrypt.compare(password, userExist.hashedPassword);

        if (!isPasswordMatch) {
            return res.status(401).json({
                message: "Invalid password.",
            });
        };

        return res.status(201).json({
            message: "Login Success.",
            user: {
                email: userExist.email,
                _id: userExist._id,
            }
        });

    } catch (err) {
        return res.status(500).json({
            message: "Login failed.",
            error: err?.message,
        })
    }
};

module.exports = { signupUser, loginUser };