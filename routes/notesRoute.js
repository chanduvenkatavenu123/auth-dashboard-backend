const express = require("express");
const router = express.Router();

const { authMiddleware } = require("../middleware/authMiddleware.js");
const { addNotes, getAllNotes, getNotesById, updateNotesById, deleteNotesById } = require("../controllers/notesController.js");

router.post("/create", authMiddleware, addNotes);

router.get("/get-notes-list", authMiddleware, getAllNotes);

router.get("/:notesId", authMiddleware, getNotesById);

router.put("/update/:notesId", authMiddleware, updateNotesById);

router.delete("/delete/:notesId", authMiddleware, deleteNotesById);

module.exports = router;
