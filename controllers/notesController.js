const Notes = require("../models/Notes.js");

const isDev = process.env.NODE_ENVIRONMENT === "development";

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

    const { search, priority, category } = req.query;

    const page = Number(req.query.page) || 1;

    const limit = Number(req.query.limit) || 10;

    try {

        const query = { userId, isDeleted: false };

        if (search) {
            query.title = { $regex: search, $options: "i" };
        };

        if (category) {
            query.category = { $regex: category, $options: "i" };
        };

        if (priority) {
            query.priority = { $regex: priority, $options: "i" };
        };

        // console.time("Fetch");

        const notes = await Notes.find(query)
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit)
            .select("title description category priority tags dueDate createdAt updatedAt")
            .lean();

        // console.timeEnd("Fetch");

        const total = await Notes.countDocuments(query);

        if (notes?.length === 0) {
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
            meta: {
                total,
                page,
                limit,
                totalRecords: Math.ceil(total / limit),
            },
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
            isDeleted: false,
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

const archiveNotesById = async (req, res) => {

    try {

        const { userId } = req;

        const { notesId } = req.params;

        const { reason } = req.body;

        if (!reason) {
            return res.status(400).json({
                success: false,
                response: null,
                message: "Reason is required."
            });
        };

        if (!notesId) {
            return res.status(400).json({
                success: false,
                response: null,
                message: "Notes Id is missing.",
            });
        };

        const archiveNotes = await Notes.findOneAndUpdate(
            { _id: notesId, userId },
            { isDeleted: true, reason, deletedAt: new Date(), },
            { new: true, runValidators: true },
        );

        if (!archiveNotes) {
            return res.status(404).json({
                success: false,
                response: null,
                message: "Notes not found.",
            });
        };

        return res.status(200).json({
            success: true,
            message: "Notes Archived successfully.",
            response: archiveNotes,
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            response: null,
            message: isDev ? err?.message : "Internal Server Error",
        });
    }

};

const getArchivedNotes = async (req, res) => {

    try {

        const { userId } = req;

        const { page, limit } = req.query;

        const query = { userId, isDeleted: true };

        const archiveList = await Notes.find(query).sort({ updatedAt: -1 });

        if (!archiveList) {
            return res.status(404).json({
                message: "No records found.",
                success: false,
                response: [],
            });
        };

        return res.status(200).json({
            success: true,
            message: "Archived notes list fetched.",
            response: archiveList,
        });

    } catch (err) {
        return res.status(500).json({
            response: null,
            success: false,
            message: isDev ? err?.message : "Internal Server Error",
        });
    }

};

const restoreNotes = async (req, res) => {

    try {
        const { userId } = req;

        const { notesId } = req.params;

        if (!notesId) {
            return res.status(400).json({
                success: false,
                message: "Notes Id is missing.",
                response: null,
            });
        };

        const retrieveNotes = await Notes.findOneAndUpdate(
            { _id: notesId, userId, isDeleted: true },
            { deletedAt: null, isDeleted: false },
            { new: true, runValidators: true },
        );

        if (!retrieveNotes) {
            return res.status(404).json({
                success: false,
                message: "Notes not found.",
                response: null,
            });
        };

        return res.status(200).json({
            success: true,
            message: "Notes restored Successfully.",
            response: retrieveNotes,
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
                message: "Notes Id is missing.",
                response: null,
            });
        };

        const deletableNotes = await Notes.findOneAndDelete(
            { userId, _id: notesId }
        );

        if (!deletableNotes) {
            return res.status(404).json({
                success: false,
                message: "Notes not found.",
                response: null,
            });
        };

        return res.status(200).json({
            success: true,
            message: "Notes Deleted Successfully.",
            response: deletableNotes,
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: isDev ? err?.message : "Internal Server Error.",
            response: null,
        });
    }

};

module.exports = { addNotes, getAllNotes, getNotesById, updateNotesById, archiveNotesById, getArchivedNotes, restoreNotes, deleteNotesById };