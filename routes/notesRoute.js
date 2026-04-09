const express = require("express");
const router = express.Router();

const { authMiddleware } = require("../middleware/authMiddleware.js");
const { addNotes, getAllNotes, getNotesById, updateNotesById, archiveNotesById, getArchivedNotes } = require("../controllers/notesController.js");

router.post("/create", authMiddleware, addNotes);

router.get("/get-notes-list", authMiddleware, getAllNotes);

router.get("/archive-list", authMiddleware, getArchivedNotes);

router.get("/:notesId", authMiddleware, getNotesById);

router.put("/update/:notesId", authMiddleware, updateNotesById);

router.patch("/soft-delete/:notesId", authMiddleware, archiveNotesById);

module.exports = router;
