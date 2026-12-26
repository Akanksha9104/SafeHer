import { Router } from "express";
import Report from "../models/Report.js";
import auth from "../middleware/auth.js";
import asyncHandler from "../utils/asyncHandler.js";

const router = Router();
router.use(auth);

router.get("/", asyncHandler(async (req, res) => {
  res.json(await Report.find({ user: req.userId }).sort({ createdAt: -1 }));
}));

router.post("/", asyncHandler(async (req, res) => {
  const { title, description, category = "Other", location } = req.body;
  if (!title?.trim() || !description?.trim()) {
    return res.status(400).json({ message: "Title and description are required." });
  }
  const report = await Report.create({ user: req.userId, title, description, category, location });
  res.status(201).json(report);
}));

export default router;
