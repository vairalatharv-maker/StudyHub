import express from "express";
import {
  createOrder,
  verifyPayment,
  paymentHistory,
  getAllPayments,
} from "../controllers/paymentController.js";

import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

const router = express.Router();

router.post(
  "/create-order",
  auth,
  createOrder
);

router.post(
  "/verify",
  auth,
  verifyPayment
);

router.get(
  "/history",
  auth,
  paymentHistory
);

router.get(
  "/all",
  auth,
  admin,
  getAllPayments
);

export default router;