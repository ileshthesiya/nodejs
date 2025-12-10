const jwt = require("jsonwebtoken");
const User = require("../Models/userModel");

exports.jwtValidation = async (req, res, next) => {
    try {
        const token = req.headers["authorization"]?.split(" ")[1];
        if (!token) {
            return res.status(401).send({
                status: 0, message: "Authorization token is missing or invalid format.",
            });
        }

        let decoded;
        try {
            decoded = jwt.verify(token, process.env.JWT_TOKEN);
        } catch (err) {
            return res.status(401).send({
                status: 0, isAuthenticated: false, message: "Session expired or invalid token. Please login again.",
            });
        }

        const { email, id } = decoded;
        if (!email || !id) {
            return res.status(401).send({ status: 0, message: "Invalid token payload.", });
        }

        const findUser = await User.findOne({ email });
        if (!findUser) {
            return res.status(401).send({ status: 0, message: "Unauthorized access.", });
        }

        req.loginUser = findUser;
        next();
    } catch (err) {
        console.log("Something went wrong", err);
        return res.status(500).send({ status: 0, message: "Something went wrong.", err });
    }
};