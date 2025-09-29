import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import express from "express";

export const applyMiddlewares = (app) => {
  // CORS (allow frontend to connect)
  app.use(
    cors({
      origin: process.env.CLIENT_URL || "http://localhost:3000",
      credentials: true,
    })
  );

  // Logging (only in development)
  if (process.env.NODE_ENV !== "production") {
    app.use(morgan("dev"));
  }

  // Body parser
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Cookie parser
  app.use(cookieParser());
};
