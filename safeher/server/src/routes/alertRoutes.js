import { Router } from "express";
import Alert from "../models/Alert.js";
import auth from "../middleware/auth.js";
import asyncHandler from "../utils/asyncHandler.js";

const router = Router();
router.use(auth);

// This deliberately records a demo event only. It does not notify contacts or emergency services.
router.post("/sos-demo", asyncHandler(async (req, res) => {
  const { location } = req.body;
  const alert = await Alert.create({
    user: req.userId,
    location: location && Number.isFinite(location.latitude) && Number.isFinite(location.longitude)
      ? location : undefined
  });
  res.status(201).json({
    message: "SOS demo recorded in SafeHer. No external alert was sent.",
    alert
  });
}));

router.get("/", asyncHandler(async (req, res) => {
  res.json(await Alert.find({ user: req.userId }).sort({ createdAt: -1 }).limit(20));
}));

export default router;
