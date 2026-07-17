import express from "express";
import {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
  searchNotes,
} from "../controllers/noteController.js";

import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.get("/", getAllNotes);

router.get("/search/:keyword", searchNotes);

router.get("/:id", getNoteById);

router.post(
  "/",
  auth,
  admin,
  upload.single("pdf"),
  createNote
);

router.put(
  "/:id",
  auth,
  admin,
  upload.single("pdf"),
  updateNote
);

router.delete(
  "/:id",
  auth,
  admin,
  deleteNote
);

export default router;