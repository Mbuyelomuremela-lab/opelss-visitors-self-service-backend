import express from "express";
import visitorRouter from "./routes/visitors.js";

const app = express();

app.use("/opelss/api/v1/visitors", visitorRouter);

export default app;
