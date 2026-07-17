import request from "supertest";
import express from "express";
import paymentRoutes from "../routes/paymentRoutes.js";

const app = express();

app.use(express.json());
app.use("/api/payment", paymentRoutes);

describe("Payment API Tests", () => {
  test("Create Order Without Token", async () => {
    const res = await request(app)
      .post("/api/payment/create-order")
      .send({
        noteId: "123456789012345678901234",
      });

    expect(res.statusCode).toBe(401);
  });

  test("Verify Payment Without Token", async () => {
    const res = await request(app)
      .post("/api/payment/verify")
      .send({
        razorpay_order_id: "order_test",
        razorpay_payment_id: "pay_test",
        razorpay_signature: "signature_test",
      });

    expect(res.statusCode).toBe(401);
  });

  test("Payment History Without Token", async () => {
    const res = await request(app).get(
      "/api/payment/history"
    );

    expect(res.statusCode).toBe(401);
  });

  test("All Payments Without Token", async () => {
    const res = await request(app).get(
      "/api/payment/all"
    );

    expect(res.statusCode).toBe(401);
  });

  test("Invalid Payment Route", async () => {
    const res = await request(app).get(
      "/api/payment/test"
    );

    expect(res.statusCode).toBe(404);
  });
});