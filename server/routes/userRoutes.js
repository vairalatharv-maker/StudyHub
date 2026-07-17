import express from "express";
import {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  makePremium,
  blockUser,
} from "../controllers/userController.js";

import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

const router = express.Router();

// Admin Routes
router.get(
  "/",
  auth,
  admin,
  getAllUsers
);

router.get(
  "/:id",
  auth,
  admin,
  getUserById
);

router.put(
  "/:id",
  auth,
  admin,
  updateUser
);

router.delete(
  "/:id",
  auth,
  admin,
  deleteUser
);

router.put(
  "/premium/:id",
  auth,
  admin,
  makePremium
);

router.put(
  "/block/:id",
  auth,
  admin,
  blockUser
);

export default router;