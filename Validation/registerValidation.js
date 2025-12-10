const joi = require("joi");
const { appConstant } = require("../CommonFunctions/appConstants")

exports.registerValidation = joi.object({
    email: joi
        .string()
        .email()
        .required()
        .messages({
            "string.email": "Invalid Email Format",
            "string.empty": "Email cannot be empty",
            "any.required": "Email is required"
        }),
    password: joi
        .string()
        .min(6)
        .max(30)
        .pattern(new RegExp(appConstant.PASSWORD_REG_EXP))
        .required()
        .messages({
            "string.empty": "Password cannot be empty",
            "string.min": "Password must be at least 6 characters",
            "string.max": "Password must be at most 30 characters",
            "any.required": "Password is required",
            "string.pattern.base": "Password must include uppercase, lowercase, number, and special character",
        }),
});