import express from "express";

const router = express.Router();

router.post("/", (req, res) => {
  res.send("you have hit the visitor post url");
});

export default router;
