process.env.NODE_ENV = "test";
process.env.JWT_SECRET = "test_secret";

const request = require("supertest");
const createApp = require("../src/app");

const app = createApp();

describe("FoodFleet backend API", () => {
  test("GET /api/health returns service status", async () => {
    const res = await request(app).get("/api/health");

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("ok");
    expect(res.body.service).toBe("foodfleet-backend");
  });

  test("POST /api/auth/login validates request body before controller work", async () => {
    const res = await request(app).post("/api/auth/login").send({ email: "bad-email", password: "" });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Validation failed");
    expect(res.body.details.length).toBeGreaterThan(0);
  });
});
