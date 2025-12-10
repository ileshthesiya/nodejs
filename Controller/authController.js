const bcrypt = require("bcrypt")
const { User } = require("../Models")
const { registerValidation, loginValidation } = require("../Validation")
const { generateToken } = require("../CommonFunctions/generateJwtToken")

exports.register = async (req, res) => {
    try {
        const { error, value } = registerValidation.validate(req.body);

        if (error) {
            return res.status(400).send({ status: 0, message: error.details[0].message });
        }

        const { email, password } = value;

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(409).send({ status: 0, message: "This email is already used.", });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            email,
            password: hashedPassword,
        });

        const token = generateToken(newUser)

        return res.status(201).send({
            status: 1,
            message: "User registered successfully",
            data: {
                _id: newUser._id,
                email: newUser.email,
                token
            },
        });
    } catch (err) {
        console.log("Catch error in register", err);
        return res.status(500).send({
            status: 0,
            message: "Internal server error in register"
        });
    }
};


exports.login = async (req, res) => {
    try {
        const { error, value } = loginValidation.validate(req.body);

        if (error) {
            return res.status(400).send({ status: 0, message: error.details[0].message });
        }

        const { email, password } = value;
        const userExists = await User.findOne({ email });
        if (!userExists) {
            return res.status(401).send({ status: 0, message: "Invalid email or password." });
        }

        const isMatch = await bcrypt.compare(password, userExists?.password);
        if (!isMatch) {
            return res.status(401).send({ status: 0, message: "Invalid email or password." });
        }

        const token = generateToken(userExists);

        return res.status(200).send({
            status: 1,
            message: "Login successful",
            data: {
                _id: userExists._id,
                email: userExists.email,
                token,
            },
        });
    } catch (err) {
        console.log("Catch error in login", err);
        return res.status(500).send({
            status: 0,
            message: "Internal server error in login"
        });
    }
};
