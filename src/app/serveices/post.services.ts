// src/services/post.service.ts
import { Post} from "../models/post.model";
export interface IPost  {
  title: string;
  content: string;
  author: string;
  createdAt: Date;
  updatedAt: Date;
}
// Get all posts
export const getAllPosts = async (): Promise<IPost[]> => {
  return await Post.find().sort({ createdAt: -1 });
};

// Create new post
export const createPost = async (data: Partial<IPost>): Promise<IPost> => {
  const newPost = new Post(data);
  return await newPost.save();
};

// Get single post by ID
export const getPostById = async (id: string): Promise<IPost | null> => {
  return await Post.findById(id);
};
