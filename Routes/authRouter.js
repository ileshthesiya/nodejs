const express = require("express");
const router = express.Router();
const { loginRateLimiter } = require("../Middleware/rateLimiter")

const { register, login } = require("../Controller/authController");

router.post("/register", register);
router.post("/login", loginRateLimiter, login);

module.exports = router;