import request from "supertest";
import { describe, expect, it } from "vitest";
import app from "../src/app";

describe("app", () => {
  it("responds to the root route", async () => {
    const response = await request(app).get("/");

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ success: true });
  });

  it("returns a JSON 404 for unknown routes", async () => {
    const response = await request(app).get("/api/v1/unknown");

    expect(response.status).toBe(404);
    expect(response.body).toMatchObject({ success: false, code: "NOT_FOUND" });
  });
});
