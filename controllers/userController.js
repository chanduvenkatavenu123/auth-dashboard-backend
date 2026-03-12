const User = require("../models/User.js");

const getProfileDetails = async (req, res) => {

    const { userId } = req;

    const userExist = await User.findById(userId).select("-password");

    if (!userExist) {
        return res.status(404).json({
            status: false,
            message: "User not found.",
            response: {},
        });
    };

    return res.status(200).json({
        status: true,
        message: "Profile Details Fetched Successfully.",
        response: userExist,
    });

};

module.exports = { getProfileDetails };