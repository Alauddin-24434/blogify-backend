"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// src/app.ts
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const post_routes_1 = require("./app/routes/post.routes");
const app = (0, express_1.default)();
// Middleware
app.use(express_1.default.json());
app.use((0, cors_1.default)({
    origin: ["https://blogify-one-beta.vercel.app", "http://localhost:3000"]
}));
// Root route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Database connected successfully!",
    });
});
// Post routes
app.use(post_routes_1.postRoutes);
exports.default = app;
