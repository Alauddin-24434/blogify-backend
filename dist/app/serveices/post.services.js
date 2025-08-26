"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPostById = exports.createPost = exports.getAllPosts = void 0;
// src/services/post.service.ts
const post_model_1 = require("../models/post.model");
// Get all posts
const getAllPosts = () => __awaiter(void 0, void 0, void 0, function* () {
    return yield post_model_1.Post.find().sort({ createdAt: -1 });
});
exports.getAllPosts = getAllPosts;
// Create new post
const createPost = (data) => __awaiter(void 0, void 0, void 0, function* () {
    const newPost = new post_model_1.Post(data);
    return yield newPost.save();
});
exports.createPost = createPost;
// Get single post by ID
const getPostById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return yield post_model_1.Post.findById(id);
});
exports.getPostById = getPostById;
