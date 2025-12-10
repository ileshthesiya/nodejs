const jwt = require("jsonwebtoken");

exports.generateToken = (userData) => {
    try {
        const expiresIn = "1d"
        const { email, _id } = userData
        if (!email || !_id) {
            console.error("Invalid user data")
            throw ("Invalid user data")
        }

        const payload = {
            email,
            id: _id
        }
        const token = jwt.sign(payload, process.env.JWT_TOKEN, { expiresIn, });

        return token;
    } catch (error) {
        console.error("Error generating JWT token:", error);
        throw error;
    }
};