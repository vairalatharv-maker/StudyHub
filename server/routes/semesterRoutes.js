import express from "express";
import {
  getAllSemesters,
  getSemesterById,
  createSemester,
  updateSemester,
  deleteSemester,
} from "../controllers/semesterController.js";

import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

const router = express.Router();

// Public Routes
router.get("/", getAllSemesters);

router.get("/:id", getSemesterById);

// Admin Routes
router.post(
  "/",
  auth,
  admin,
  createSemester
);

router.put(
  "/:id",
  auth,
  admin,
  updateSemester
);

router.delete(
  "/:id",
  auth,
  admin,
  deleteSemester
);

export default router;