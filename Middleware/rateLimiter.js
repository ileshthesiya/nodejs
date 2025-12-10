const rateLimit = require("express-rate-limit");
const { appConstant } = require("../CommonFunctions/appConstants")

exports.loginRateLimiter = rateLimit({
    windowMs: appConstant.RATE_LIMIT_TIME,
    max: appConstant.RATE_LIMIT_ATTEMPTS,
    standardHeaders: true,
    legacyHeaders: false,
    statusCode: 429,
    handler: (req, res) => {
        return res.status(429).send({
            status: 0,
            message: "Too many login attempts. Please try again after 10 minutes.",
        });
    },
});
