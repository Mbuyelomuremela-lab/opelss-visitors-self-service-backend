import express from "express";
import { logVisitor } from "../controllers/visitors.js";

const router = express.Router();

router.post("/", logVisitor);

export default router;
