"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.postRoutes = void 0;
const express_1 = __importDefault(require("express"));
const post_controller_1 = require("../controllers/post.controller");
const router = express_1.default.Router();
// ✅ GET all posts
router.get("/posts", post_controller_1.getPosts);
// ✅ POST create new post
router.post("/posts", post_controller_1.addPost);
// ✅ GET single post by id
router.get("/posts/:id", post_controller_1.getPost);
exports.postRoutes = router;
