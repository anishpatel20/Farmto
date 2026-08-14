const request = require("supertest");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

const app = require("../app");
const User = require("../models/User");

dotenv.config();

const TEST_DB_URI = "mongodb://127.0.0.1:27017/farmto_test";

const testUser = {
    fullName: "Jest Test User",
    email: `jest${Date.now()}@example.com`,
    password: "Test@12345",
    role: "buyer",
    phone: "9876543210",
};

describe("Authentication API", () => {

    beforeAll(async () => {
        await mongoose.connect(TEST_DB_URI);
    });

    afterAll(async () => {
        await User.deleteMany({
            email: testUser.email,
        });

        await mongoose.connection.close();
    });


    // Test 1: Register user
    test("should register a new user successfully", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send(testUser);

        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe(
            "User registered successfully"
        );
        expect(response.body.user.email).toBe(testUser.email);
    });


    // Test 2: Duplicate email
    test("should reject registration with duplicate email", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send(testUser);

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Email already exists");
    });


    // Test 3: Successful login
    test("should login with valid credentials", async () => {
        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: testUser.email,
                password: testUser.password,
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe("Login successful");
        expect(response.body.user.email).toBe(testUser.email);
        expect(response.headers["set-cookie"]).toBeDefined();
    });


    // Test 4: Wrong password
    test("should reject login with incorrect password", async () => {
        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: testUser.email,
                password: "WrongPassword123",
            });

        expect(response.statusCode).toBe(401);
        expect(response.body.message).toBe("Invalid password");
    });


    // Test 5: Logout
    test("should logout an authenticated user", async () => {

        // First login to get authentication cookie
        const loginResponse = await request(app)
            .post("/api/auth/login")
            .send({
                email: testUser.email,
                password: testUser.password,
            });

        const cookies = loginResponse.headers["set-cookie"];

        expect(cookies).toBeDefined();

        // Send the cookie to the protected logout route
        const response = await request(app)
            .post("/api/auth/logout")
            .set("Cookie", cookies);

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe(
            "Logged out successfully"
        );
    });

});