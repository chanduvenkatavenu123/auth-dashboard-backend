const express = require("express");
const router = express.Router();
const validatePassword = require("../middleware/validatePassword.js");

const { signupUser, loginUser } = require("../controllers/authController.js");

router.post("/signup", validatePassword, signupUser);

router.post("/login", validatePassword, loginUser);

module.exports = router;

