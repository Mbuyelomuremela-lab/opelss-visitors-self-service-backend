import express from "express";
import visitorRouter from "./routes/visitors.js";
import cors from "cors";

const app = express();

const origins = ["http://localhost:5173","https://opelss-self-service.vercel.app"];

app.use(
  cors({
    origin: origins,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);

app.use(express.json());

app.use("/opelss/api/v1/visitors", visitorRouter);

export default app;
