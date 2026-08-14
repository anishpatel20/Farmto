const request = require("supertest");
const app = require("../app");

describe("FarmTo Backend API", () => {
    test("GET / should return backend running message", async () => {
        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.text).toBe("Farmto Backend Running");
    });
});

