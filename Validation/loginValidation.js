const joi = require("joi");

exports.loginValidation = joi.object({
    email: joi
        .string()
        .email()
        .required()
        .messages({
            "string.email": "Invalid Email Format",
            "string.empty": "Email cannot be empty",
            "any.required": "Email is required",
        }),

    password: joi
        .string()
        .required()
        .messages({
            "string.empty": "Password cannot be empty",
            "any.required": "Password is required",
        }),
});
