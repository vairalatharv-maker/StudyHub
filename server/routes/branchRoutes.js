import express from "express";
import {
  getAllBranches,
  getBranchById,
  createBranch,
  updateBranch,
  deleteBranch,
} from "../controllers/branchController.js";

import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

const router = express.Router();

// Public Routes
router.get("/", getAllBranches);

router.get("/:id", getBranchById);

// Admin Routes
router.post(
  "/",
  auth,
  admin,
  createBranch
);

router.put(
  "/:id",
  auth,
  admin,
  updateBranch
);

router.delete(
  "/:id",
  auth,
  admin,
  deleteBranch
);

export default router;