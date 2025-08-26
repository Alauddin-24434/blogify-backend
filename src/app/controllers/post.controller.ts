// src/controllers/post.controller.ts
import { Request, Response } from "express";
import * as postService from "../serveices/post.services";
import { asyncHandler } from  "../utills/catchAsync";

// Get all posts
export const getPosts = asyncHandler(async (req: Request, res: Response) => {
  const posts = await postService.getAllPosts();
  res.json(posts);
});

// Create post
export const addPost = asyncHandler(async (req: Request, res: Response) => {
  const { title, content, author } = req.body as {
    title: string;
    content: string;
    author: string;
  };

  const post = await postService.createPost({ title, content, author });
  res.status(201).json(post);
});

// Get single post
export const getPost = asyncHandler(async (req: Request, res: Response) => {
  const post = await postService.getPostById(req.params.id);
  if (!post) {
    const error: any = new Error("Post not found");
    error.statusCode = 404;
    throw error;
  }
  res.json(post);
});
