
import 'dotenv/config';
import Fastify, { FastifyInstance, RouteOptions } from "fastify";
import cors from "@fastify/cors";
import mongoose from "mongoose";
import { Routes } from "./routes/routes";

const fastify: FastifyInstance = Fastify({ logger: true });

const PORT = Number(process.env.PORT) || 3030;

const start = async () => {
  try {
    await fastify.register(cors, {
      origin: "*",
      methods: ["GET", "POST", "PUT", "DELETE"],
      allowedHeaders: ["Content-Type", "Authorization"],
    });

    // Check MongoDB URI
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing in .env file");
    }

    // MongoDB connection
    console.log("Connecting to MongoDB...");

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully!");

    fastify.get("/", async () => {
      return {
        success: true,
        message: "Trip Planner Backend is running!"
      };
    });

    const routes = new Routes();

    routes.routes.forEach((route: RouteOptions) => {
      fastify.route(route);
    });

    await fastify.listen({ port: PORT, host: "0.0.0.0" });

    console.log(`Server running on port ${PORT}`);

  } catch (error) {
    fastify.log.error(error);
    process.exit(1);
  }
};

start();
