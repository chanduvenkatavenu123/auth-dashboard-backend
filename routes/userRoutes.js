const express = require("express");
const router = express.Router();
const { authMiddleware } = require("../middleware/authMiddleware.js");
const { getProfileDetails } = require("../controllers/userController.js");

router.get("/profile-details", authMiddleware, getProfileDetails);

module.exports = router;