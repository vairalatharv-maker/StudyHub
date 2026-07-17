import express from "express";
import {
  getDashboard,
  getUsers,
  deleteUser,
  getNotes,
  deleteNote,
  getPayments,
} from "../controllers/adminController.js";

import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";
import upload from "../middleware/upload.js";
import { createNote } from "../controllers/noteController.js";

const router = express.Router();

/* Dashboard */
router.get("/dashboard", auth, admin, getDashboard);

/* Users */
router.get("/users", auth, admin, getUsers);
router.delete("/users/:id", auth, admin, deleteUser);

/* Notes */
router.get("/notes", auth, admin, getNotes);

router.post(
  "/notes",
  auth,
  admin,
  upload.single("pdf"),
  createNote
);

router.delete(
  "/notes/:id",
  auth,
  admin,
  deleteNote
);

/* Payments */
router.get("/payments", auth, admin, getPayments);

export default router;