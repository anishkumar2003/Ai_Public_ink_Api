import express from "express";
import cors from "cors";
import geminiRoutes from "./routes/gemini.routes.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/v1/gemini", geminiRoutes);

app.use(errorMiddleware);

export default app;
