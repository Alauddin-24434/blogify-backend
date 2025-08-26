import express from "express";
import { addPost, getPost, getPosts } from "../controllers/post.controller";

const router = express.Router();

// ✅ GET all posts
router.get("/posts", getPosts);

// ✅ POST create new post
router.post("/posts", addPost);

// ✅ GET single post by id
router.get("/posts/:id", getPost);

export const postRoutes=router;
