const jwt = require('jsonwebtoken');
require('dotenv').config();
const NODE_ENV= "development"
const JWT_SECRET="Mun+eeb@-Hello#(*(+dB+)*)"

const generateTokenAndCookie = (res, userId) => {
    try {
        if (!JWT_SECRET) {
            throw new Error("JWT secret not configured");
        }

        const token = jwt.sign({ userId },JWT_SECRET, {
            expiresIn: "7d"
        });

        res.cookie('token', token, {
            httpOnly: true,
            secure: NODE_ENV !== "development",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });
        return token;
    } catch (error) {
        console.error("Token generation error:", error);
        throw error;
    }
};

module.exports = { generateTokenAndCookie };