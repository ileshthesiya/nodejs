const Notes = require("../Models/notesModel")
const { noteValidation } = require("../Validation");
const mongoose = require("mongoose");

exports.createNote = async (req, res) => {
    try {
        const { error, value } = noteValidation.validate(req.body);

        if (error) {
            return res.status(400).send({ status: 0, message: error.details[0].message });
        }
        const { loginUser } = req

        const { title, content, colorLabel } = value;
        const checkTitle = await Notes.findOne({ title, userId: loginUser?._id });
        if (checkTitle) {
            return res.status(409).send({ status: 0, message: "This title already used by you." })
        }

        const create = await Notes.create({
            userId: loginUser?._id,
            title,
            content,
            colorLabel
        })

        return res.status(201).send({
            status: 1,
            message: "Note created successfully",
            data: create
        });

    } catch (err) {
        console.log("Catch error in create note", err);
        return res.status(500).send({
            status: 0,
            message: "Internal server error in create note"
        });
    }
};

exports.editNote = async (req, res) => {
    try {
        const { noteId } = req.params;
        if (!mongoose.isValidObjectId(noteId)) {
            return res.status(400).send({ status: 0, message: "Invalid Note Id" })
        }
        const { error, value } = noteValidation.validate(req.body);
        if (error) {
            return res.status(400).send({ status: 0, message: error.details[0].message });
        }

        const { loginUser } = req;
        const { title, content, colorLabel } = value;

        const noteData = await Notes.findOne({ _id: noteId, userId: loginUser?._id });
        if (!noteData) {
            return res.status(404).send({ status: 0, message: "Note data not found with given id" });
        }

        const duplicate = await Notes.findOne({
            _id: { $ne: noteId },
            userId: loginUser?._id,
            title
        });
        if (duplicate) {
            return res.status(409).send({ status: 0, message: "This title is already used by you." });
        }

        noteData.title = title;
        noteData.content = content;
        noteData.colorLabel = colorLabel;
        noteData.lastEdited = new Date();

        await noteData.save();

        return res.status(200).send({
            status: 1,
            message: "Note updated successfully",
            data: noteData
        });
    } catch (err) {
        console.log("Catch error in edit note", err);
        return res.status(500).send({
            status: 0,
            message: "Internal server error in edit note"
        });
    }
};

exports.getMyNoteList = async (req, res) => {
    try {
        const { loginUser } = req;
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        if (page < 1 || limit < 1) {
            return res.status(400).send({ status: 0, message: "Page or Limit must be greater than 0" })
        }
        const skip = (page - 1) * limit;

        const { filter, search } = req.query;

        let query = { userId: loginUser?._id };

        if (filter) {
            if (filter === "pinned") query.pinned = true;
            else if (filter === "archived") query.archived = true;
            else return res.status(400).send({ status: 0, message: "Invalid filter value" })
        }

        if (search) {
            query.$or = [
                { title: { $regex: search, $options: "i" } },
                { content: { $regex: search, $options: "i" } },
                { colorLabel: { $regex: search, $options: "i" } }
            ];
        }

        const [totalNotes, noteListData] = await Promise.all([
            Notes.countDocuments(query),
            Notes.find(query)
                .sort({ pinned: -1, lastEdited: -1 })
                .skip(skip)
                .limit(limit)
                .select("-userId")
        ]);

        return res.status(200).send({
            status: 1,
            message: "Note list fetched successfully",
            paginationData: {
                total: totalNotes,
                page,
                limit,
                totalPages: Math.ceil(totalNotes / limit)
            },
            data: noteListData
        });

    } catch (err) {
        console.log("Catch error in get my note list", err);
        return res.status(500).send({
            status: 0,
            message: "Internal server error in get my note list"
        });
    }
};

exports.getNoteById = async (req, res) => {
    try {
        const { noteId } = req.params;
        if (!mongoose.isValidObjectId(noteId)) {
            return res.status(400).send({ status: 0, message: "Invalid Note Id" })
        }
        const { loginUser } = req;

        const note = await Notes.findOne({ _id: noteId, userId: loginUser?._id });
        if (!note) {
            return res.status(404).send({ status: 0, message: "Note data not found with given id" });
        }

        return res.status(200).send({
            status: 1,
            message: "Note data fetched successfully",
            data: note
        });
    } catch (err) {
        console.log("Catch error in get note by id", err);
        return res.status(500).send({
            status: 0,
            message: "Internal server error in get note by id"
        });
    }
};

exports.deleteNote = async (req, res) => {
    try {
        const { noteId } = req.params;
        if (!mongoose.isValidObjectId(noteId)) {
            return res.status(400).send({ status: 0, message: "Invalid Note Id" })
        }
        const { loginUser } = req;

        const note = await Notes.findOneAndDelete({ _id: noteId, userId: loginUser?._id });
        if (!note) {
            return res.status(404).send({ status: 0, message: "Note data not found with given id" });
        }

        return res.status(200).send({
            status: 1,
            message: "Note deleted successfully"
        });
    } catch (err) {
        console.log("Catch error in delete note", err);
        return res.status(500).send({
            status: 0,
            message: "Internal server error delete note"
        });
    }
};

exports.pinNote = async (req, res) => {
    try {
        const { noteId } = req.params;
        if (!mongoose.isValidObjectId(noteId)) {
            return res.status(400).send({ status: 0, message: "Invalid Note Id" })
        }
        const { loginUser } = req;

        const noteData = await Notes.findOne({ _id: noteId, userId: loginUser?._id });
        if (!noteData) {
            return res.status(404).send({ status: 0, message: "Note data not found with given id" });
        }

        noteData.pinned = !noteData.pinned;
        await noteData.save();

        return res.status(200).send({
            status: 1,
            message: noteData.pinned ? "Note pinned successfully" : "Note unpinned successfully",
            data: noteData
        });
    } catch (err) {
        console.log("Catch error in pin note", err);
        return res.status(500).send({
            status: 0,
            message: "Internal server error pin note"
        });
    }
};

exports.archiveNote = async (req, res) => {
    try {
        const { noteId } = req.params;
        if (!mongoose.isValidObjectId(noteId)) {
            return res.status(400).send({ status: 0, message: "Invalid Note Id" })
        }
        const { loginUser } = req;

        const noteData = await Notes.findOne({ _id: noteId, userId: loginUser?._id });
        if (!noteData) {
            return res.status(404).send({ status: 0, message: "Note data not found with given id" });
        }

        noteData.archived = !noteData.archived;
        await noteData.save();

        return res.status(200).send({
            status: 1,
            message: noteData.archived ? "Note archived successfully" : "Note unarchived successfully",
            data: noteData
        });
    } catch (err) {
        console.log("Catch error in archive note", err);
        return res.status(500).send({
            status: 0,
            message: "Internal server error archive note"
        });
    }
};