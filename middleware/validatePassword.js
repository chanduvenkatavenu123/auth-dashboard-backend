const validatePassword = (req, res, next) => {

    const { password } = req.body;

    if (!password) {
        return res.status(400).json({
            message: "Password is required.",
        });
    };

    const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (!passwordRegex.test(password)) {
        return res.status(400).json({
            message: "Password must be at least 8 characters and include uppercase, lowercase, number, and special character",
        });
    };

    next();

};

module.exports = validatePassword;