const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User.js");

const signupUser = async (req, res) => {

    try {
        const { email, password, fullName } = req.body;

        if (!email || !password || !fullName) {
            return res.status(400).json({
                message: "All fields are required.",
            });
        };

        const userExist = await User.findOne({ email });

        if (userExist) {
            return res.status(409).json({
                message: "User Already Exists with this mail.",
            });
        };

        // A salt is a unique, random string of characters added to a password before it is hashed Eg: below 10.

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = {
            fullName,
            email,
            password: hashedPassword,
        };

        const response = new User(newUser);

        await response.save();

        // console.log("User Created", response);

        return res.status(201).json({
            message: "User Created Successfully.",
            status: true,
            statusCode: 201,
            data: {
                _id: response?._id,
            }
        });

    } catch (err) {
        return res.status(500).json({
            message: "Sign-Up failed.",
            response: {
                message: err?.message,
            },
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
            return res.status(400).json({
                message: "Password is required."
            });
        };

        const userExist = await User.findOne({ email });

        if (!userExist) {
            return res.status(404).json({
                message: "User not found with this mail.",
            });
        };

        const isPasswordMatch = await bcrypt.compare(password, userExist.password);

        if (!isPasswordMatch) {
            return res.status(401).json({
                message: "Invalid password.",
            });
        };

        const token = jwt.sign(
            { userId: userExist?._id },
            process.env.JWT_SECRET,
            { expiresIn: "10h" },
        );

        return res.status(200).json({
            message: "Login Success.",
            user: {
                email: userExist.email,
                _id: userExist._id,
                token,
            },
        });

    } catch (err) {
        return res.status(500).json({
            message: "Login failed.",
            error: err?.message,
        })
    }
};

module.exports = { signupUser, loginUser };