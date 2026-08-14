const request = require("supertest");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const app = require("../app");
const User = require("../models/User");
const FreshProduct = require("../models/FreshProduct");

const TEST_DB_URI = "mongodb://127.0.0.1:27017/farmto_test";

const testUser = {
    fullName: "Fresh Product Test User",
    email: `freshtest${Date.now()}@example.com`,
    password: "Test@12345",
    role: "farmer",
    phone: "9876543210",
};

let testProduct;
let authCookie;

describe("Fresh Product API", () => {

    beforeAll(async () => {
        await mongoose.connect(TEST_DB_URI);

        // Create test user through actual register API
        await request(app)
            .post("/api/auth/register")
            .send(testUser);

        // Login to get authentication cookie
        const loginResponse = await request(app)
            .post("/api/auth/login")
            .send({
                email: testUser.email,
                password: testUser.password,
            });

        authCookie = loginResponse.headers["set-cookie"][0].split(";")[0];

        // Find the created user
        const user = await User.findOne({
            email: testUser.email,
        });

        // Create test product directly in MongoDB
        testProduct = await FreshProduct.create({
            owner: user._id,
            productName: "Test Tomatoes",
            category: "Vegetables",
            quantity: 100,
            harvestDate: new Date("2026-08-10"),
            expiryDate: new Date("2026-08-20"),
            description: "Fresh farm tomatoes for testing",
            price: 50,
            minimumOrder: 5,
            priceType: "fixed",
            status: "available",
            state: "Gujarat",
            district: "Ahmedabad",
            city: "Ahmedabad",
            area: "Test Area",
            landmark: "Test Landmark",
            pincode: "380001",
            images: [],
        });
    });


    afterAll(async () => {
        // Delete test product
        await FreshProduct.deleteMany({
            owner: testProduct.owner,
        });

        // Delete test user
        await User.deleteMany({
            email: testUser.email,
        });

        await mongoose.connection.close();
    });


    test("should get all available fresh products", async () => {

        const response = await request(app)
            .get("/api/fresh-products");

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(Array.isArray(response.body.products)).toBe(true);
    });


    test("should get a single fresh product", async () => {

        const response = await request(app)
            .get(`/api/fresh-products/${testProduct._id}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.product._id).toBe(
            testProduct._id.toString()
        );
    });


    test("should filter products by category", async () => {

        const response = await request(app)
            .get("/api/fresh-products")
            .query({
                category: "Vegetables",
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);

        response.body.products.forEach((product) => {
            expect(product.category).toBe("Vegetables");
        });
    });


    test("should return 404 when product does not exist", async () => {

        const fakeProductId = new mongoose.Types.ObjectId();

        const response = await request(app)
            .get(`/api/fresh-products/${fakeProductId}`);

        expect(response.statusCode).toBe(404);
        expect(response.body.message).toBe("Product not found");
    });


    test("should get authenticated farmer's own products", async () => {

        const response = await request(app)
            .get("/api/fresh-products/my-products")
            .set("Cookie", authCookie);

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(Array.isArray(response.body.products)).toBe(true);

        expect(
            response.body.products.some(
                (product) =>
                    product._id === testProduct._id.toString()
            )
        ).toBe(true);
    });

});