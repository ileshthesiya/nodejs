const { registerValidation } = require("./registerValidation");
const { loginValidation } = require("./loginValidation");
const { noteValidation } = require("./noteValidation")

module.exports = {
    registerValidation,
    loginValidation,
    noteValidation
}