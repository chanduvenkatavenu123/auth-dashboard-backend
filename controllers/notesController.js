const Notes = require("../models/Notes.js");

const isDev = process.env.NODE_ENV === "development";

const addNotes = async (req, res) => {

    const { userId } = req;

    try {
        const { title, description, category, priority, tags, dueDate } = req.body;

        const note = new Notes({
            title,
            description,
            category,
            priority,
            tags,
            dueDate,
            userId,
        });

        const savedNote = await note.save();

        return res.status(201).json({
            success: true,
            message: "Notes created successfully",
            response: savedNote,
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: isDev ? err?.message : "Internal Server Error.",
            response: null,
        });
    }
};

const getAllNotes = async (req, res) => {

    const { userId } = req;

    try {

        const notes = await Notes.find({ userId });

        if (!notes) {
            return res.status(200).json({
                success: false,
                response: [],
                message: "No records found."
            });
        };

        return res.status(200).json({
            success: true,
            message: "Notes fetched successfully",
            response: notes,
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: isDev ? err?.message : "Internal Server Error.",
            response: null,
        });
    }
};

const getNotesById = async (req, res) => {

    const { userId } = req;
    const { notesId } = req.params;

    try {

        const note = await Notes.findOne({
            _id: notesId,
            userId,
        });

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found",
                response: {},
            });
        };

        return res.status(200).json({
            success: true,
            message: "Note fetched successfully",
            response: note,
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: isDev ? err?.message : "Internal Server Error.",
            response: null,
        });
    }
};

const updateNotesById = async (req, res) => {

    const { userId } = req;

    const { notesId } = req.params;

    try {

        const allowedFields = [
            "title",
            "description",
            "category",
            "priority",
            "tags",
            "dueDate",
        ];

        const updateData = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field];
            };
        };

        if (updateData.dueDate) {
            updateData.dueDate = new Date(updateData.dueDate);
        };

        const updatedNote = await Notes.findOneAndUpdate(
            { _id: notesId, userId },
            updateData,
            {
                new: true,
                runValidators: true,
            }
        );

        if (!updatedNote) {
            return res.status(404).json({
                success: false,
                message: "Notes not found",
                response: null,
            });
        }

        return res.status(200).json({
            success: true,
            message: "Note updated successfully",
            response: updatedNote,
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: isDev ? err?.message : "Internal Server Error.",
            response: null,
        });
    }
};

const deleteNotesById = async (req, res) => {

    try {

        const { userId } = req;

        const { notesId } = req.params;

        if (!notesId) {
            return res.status(400).json({
                success: false,
                response: null,
                message: "Notes Id is missing.",
            });
        };

        const deletableNotes = await Notes.findOneAndDelete({ _id: notesId, userId });

        if (!deletableNotes) {
            return res.status(404).json({
                success: false,
                response: null,
                message: "Notes not found.",
            });
        };

        return res.status(200).json({
            success: true,
            response: deletableNotes,
            message: "Notes deleted successfully.",
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            response: null,
            message: isDev ? err?.message : "Internal Server Error",
        });
    }

};

module.exports = { addNotes, getAllNotes, getNotesById, updateNotesById, deleteNotesById };