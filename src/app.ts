// src/app.ts
import express, { Application, Request, Response } from "express";
import cors from "cors";
import { postRoutes } from "./app/routes/post.routes";

const app: Application = express();

// Middleware
app.use(express.json());
app.use(cors({
    origin:["https://blogify-one-beta.vercel.app","http://localhost:3000"]
}));

// Root route
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Database connected successfully!",
  });
});

// Post routes
app.use(postRoutes);

export default app;
