const joi = require("joi");

exports.noteValidation = joi.object({
    title: joi
        .string()
        .max(100)
        .required()
        .messages({
            "string.empty": "Title cannot be empty",
            "string.max": "Title must be at most 100 characters",
            "any.required": "Title is required",
        }),
    content: joi
        .string()
        .max(500)
        .required()
        .messages({
            "string.empty": "Content cannot be empty",
            "string.max": "Content must be at most 500 characters",
            "any.required": "Content is required",
        }),
    colorLabel: joi
        .string()
        .min(3)
        .max(30)
        .required()
        .messages({
            "string.empty": "Color label cannot be empty",
            "string.min": "Color label must be at least 3 characters",
            "string.max": "Color label must be at most 30 characters",
            "any.required": "Color label is required",
        }),
});