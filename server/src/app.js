import express from "express";
import { applyMiddlewares } from "./middleware/middlewares.js";

import router from "./routes/router.js";

const app = express();

// Apply all common middlewares (CORS, parsers, logging, etc.)
applyMiddlewares(app);

app.use("/api", router);

export default app;
