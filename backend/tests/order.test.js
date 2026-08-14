const request = require("supertest");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const app = require("../app");
const User = require("../models/User");
const Order = require("../models/Order");
const FreshProduct = require("../models/FreshProduct");

const TEST_DB_URI = "mongodb://127.0.0.1:27017/farmto_test";

const testUser = {
    fullName: "Order Test User",
    email: `ordertest${Date.now()}@example.com`,
    password: "Test@12345",
    role: "buyer",
    phone: "9876543210",
};

let authCookie;
let testOrder;
let testProduct;

describe("Order API", () => {

    beforeAll(async () => {
        await mongoose.connect(TEST_DB_URI);

        // Register test user
        await request(app)
            .post("/api/auth/register")
            .send(testUser);

        // Login test user
        const loginResponse = await request(app)
            .post("/api/auth/login")
            .send({
                email: testUser.email,
                password: testUser.password,
            });

        authCookie = loginResponse.headers["set-cookie"][0]
            .split(";")[0];

        // Find test user
        const user = await User.findOne({
            email: testUser.email,
        });

        // Create test product
        testProduct = await FreshProduct.create({
            owner: user._id,
            productName: "Order Test Tomatoes",
            category: "Vegetables",
            quantity: 100,
            harvestDate: new Date("2026-08-10"),
            expiryDate: new Date("2026-08-20"),
            description: "Fresh tomatoes for order testing",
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

        // Create test order
        testOrder = await Order.create({
            buyer: user._id,
            items: [
                {
                    product: testProduct._id,
                    productName: testProduct.productName,
                    quantity: 5,
                    price: 50,
                },
            ],
            subtotal: 250,
            deliveryFee: 50,
            tax: 13,
            totalAmount: 313,
            deliveryAddress: {
                address: "Test Address",
                city: "Ahmedabad",
                state: "Gujarat",
                pincode: "380001",
            },
            status: "Pending",
        });
    });


    afterAll(async () => {

        await Order.deleteMany({
            buyer: testOrder.buyer,
        });

        await FreshProduct.deleteMany({
            _id: testProduct._id,
        });

        await User.deleteMany({
            email: testUser.email,
        });

        await mongoose.connection.close();
    });


    test("should get logged-in user's orders", async () => {

        const response = await request(app)
            .get("/api/orders")
            .set("Cookie", authCookie);

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(Array.isArray(response.body.orders)).toBe(true);

        expect(
            response.body.orders.some(
                (order) =>
                    order._id === testOrder._id.toString()
            )
        ).toBe(true);
    });


    test("should get a single order by ID", async () => {

        const response = await request(app)
            .get(`/api/orders/${testOrder._id}`)
            .set("Cookie", authCookie);

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);

        expect(response.body.order._id).toBe(
            testOrder._id.toString()
        );
    });


    test("should return 404 when order does not exist", async () => {

        const fakeOrderId = new mongoose.Types.ObjectId();

        const response = await request(app)
            .get(`/api/orders/${fakeOrderId}`)
            .set("Cookie", authCookie);

        expect(response.statusCode).toBe(404);
        expect(response.body.message).toBe("Order not found");
    });


    test("should cancel a pending order", async () => {

        const response = await request(app)
            .patch(`/api/orders/${testOrder._id}/cancel`)
            .set("Cookie", authCookie);

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe(
            "Order cancelled successfully"
        );

        expect(response.body.order.status).toBe("Cancelled");
    });


    test("should reject an invalid order status", async () => {

        const response = await request(app)
            .patch(`/api/orders/seller/${testOrder._id}/status`)
            .set("Cookie", authCookie)
            .send({
                status: "InvalidStatus",
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe(
            "Invalid order status"
        );
    });

});