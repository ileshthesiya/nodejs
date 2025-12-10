const express = require('express');
const router = express.Router();

router.use("/auth", require("./authRouter"));
router.use("/note", require("./notesRouter"));

module.exports = router;
