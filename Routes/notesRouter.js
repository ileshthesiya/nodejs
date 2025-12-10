const express = require("express");
const router = express.Router();
const { jwtValidation } = require("../Middleware/jwtValidation")
const { createNote, editNote, getMyNoteList, getNoteById, deleteNote, pinNote, archiveNote } = require("../Controller/notesController");

router.post("/createNote", jwtValidation, createNote);
router.put("/editNote/:noteId", jwtValidation, editNote);
router.get("/getMyNoteList", jwtValidation, getMyNoteList);
router.get("/getNoteById/:noteId", jwtValidation, getNoteById);
router.delete("/deleteNote/:noteId", jwtValidation, deleteNote);
router.get("/pinNote/:noteId", jwtValidation, pinNote);
router.get("/archiveNote/:noteId", jwtValidation, archiveNote);

module.exports = router;