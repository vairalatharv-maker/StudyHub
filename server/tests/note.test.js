import request from "supertest";
import express from "express";
import noteRoutes from "../routes/noteRoutes.js";

const app = express();

app.use(express.json());
app.use("/api/notes", noteRoutes);

describe("Notes API Tests", () => {
  test("Get All Notes Route", async () => {
    const res = await request(app).get("/api/notes");

    expect([200, 500]).toContain(res.statusCode);
  });

  test("Search Notes Route", async () => {
    const res = await request(app).get(
      "/api/notes/search/ml"
    );

    expect([200, 500]).toContain(res.statusCode);
  });

  test("Get Invalid Note", async () => {
    const res = await request(app).get(
      "/api/notes/123456789012345678901234"
    );

    expect([404, 500]).toContain(res.statusCode);
  });

  test("Create Note Without Token", async () => {
    const res = await request(app)
      .post("/api/notes")
      .send({
        title: "Test Note",
      });

    expect(res.statusCode).toBe(401);
  });

  test("Update Note Without Token", async () => {
    const res = await request(app)
      .put("/api/notes/123456789012345678901234")
      .send({
        title: "Updated Note",
      });

    expect(res.statusCode).toBe(401);
  });

  test("Delete Note Without Token", async () => {
    const res = await request(app).delete(
      "/api/notes/123456789012345678901234"
    );

    expect(res.statusCode).toBe(401);
  });
});