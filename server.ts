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

    // MongoDB connection
    await mongoose.connect(
      process.env.MONGO_URI
    );

    // Register routes
    const routes = new Routes();
    routes.routes.forEach((route: RouteOptions) => {
      fastify.route(route);
    });

    // Start server
    await fastify.listen({ port: PORT, host: "0.0.0.0" });
  } catch (error) {
    console.log(error)
    process.exit(1);
  }
};

start();
