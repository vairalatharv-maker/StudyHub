import request from "supertest";
import express from "express";
import authRoutes from "../routes/authRoutes.js";

const app = express();

app.use(express.json());
app.use("/api/auth", authRoutes);

describe("Auth API Tests", () => {
  test("GET Invalid Route", async () => {
    const res = await request(app).get("/api/auth/test");

    expect(res.statusCode).toBe(404);
  });

  test("Register Without Data", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({});

    expect(res.statusCode).toBeGreaterThanOrEqual(400);
  });

  test("Login Without Data", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({});

    expect(res.statusCode).toBeGreaterThanOrEqual(400);
  });

  test("Profile Without Token", async () => {
    const res = await request(app).get(
      "/api/auth/profile"
    );

    expect(res.statusCode).toBe(401);
  });

  test("Update Profile Without Token", async () => {
    const res = await request(app)
      .put("/api/auth/profile")
      .send({
        fullName: "Test User",
      });

    expect(res.statusCode).toBe(401);
  });
});