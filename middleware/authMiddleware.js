const jwt = require("jsonwebtoken");

const authMiddleware = async (req, res, next) => {

    const { authorization } = req.headers;

    if (!authorization) {
        return res.status(401).json({
            message: "Unauthorized. Token is missing in headers.",
        });
    };

    const token = authorization.split(" ")?.[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded?.userId;
        next();
    } catch (err) {
        return res.status(401).json({
            message: "Token expired or invalid.",
        });
    }

};

module.exports = { authMiddleware };