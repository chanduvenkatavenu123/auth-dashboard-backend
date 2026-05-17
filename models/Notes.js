const mongoose = require("mongoose");

const notesSchema = new mongoose.Schema(
    {
        title: {
            index: true,
            type: String,
            required: [true, "Title is required."],
            minLength: [3, "Title must be at least 3 characters."],
            maxLength: [100, "Title cannot exceed more than 100 characters."],
            trim: true,
        },
        description: {
            type: String,
            maxLength: [500, "Description cannot exceed more than 500 characters."],
        },
        category: {
            index: true,
            type: String,
            enum: ["work", "personal", "study", "other"],
            default: "other",
            required: [true, "Category is required."],
        },
        priority: {
            index: true,
            type: String,
            enum: ["low", "medium", "high"],
            default: "medium",
            required: [true, "Priority is required."],
        },
        tags: {
            type: [String],
            required: [true, "Minimum 1 tag is required."],
            validate: {
                validator: function (t) {
                    return t?.length <= 5
                },
                message: "Max 5 tag allowed."
            }
        },
        dueDate: {
            type: Date,
            required: [true, "Date is required."],
            validate: {
                validator: function (d) {
                    return d > Date.now();
                },
                message: "Due Date must be in the future."
            },
        },
        userId: {
            type: mongoose.Schema.ObjectId,
            ref: ""
        },
        isDeleted: {
            type: Boolean,
            default: false,
        },
        deletedAt: {
            type: Date,
            default: null,
        },
        reason: {
            type: String,
        },
    },
    {
        timestamps: true,
    },
);

module.exports = mongoose.model("Notes", notesSchema);