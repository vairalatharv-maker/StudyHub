import express from "express";
import {
  getAllSubjects,
  getSubjectById,
  createSubject,
  updateSubject,
  deleteSubject,
} from "../controllers/subjectController.js";

import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

const router = express.Router();

// Public Routes
router.get("/", getAllSubjects);

router.get("/:id", getSubjectById);

// Admin Routes
router.post(
  "/",
  auth,
  admin,
  createSubject
);

router.put(
  "/:id",
  auth,
  admin,
  updateSubject
);

router.delete(
  "/:id",
  auth,
  admin,
  deleteSubject
);

export default router;