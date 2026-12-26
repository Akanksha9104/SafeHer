import { Router } from "express";
import Contact from "../models/Contact.js";
import auth from "../middleware/auth.js";
import asyncHandler from "../utils/asyncHandler.js";

const router = Router();
router.use(auth);

router.get("/", asyncHandler(async (req, res) => {
  res.json(await Contact.find({ user: req.userId }).sort({ createdAt: -1 }));
}));

router.post("/", asyncHandler(async (req, res) => {
  const { name, phone, relationship = "", email = "" } = req.body;
  if (!name?.trim() || !phone?.trim()) return res.status(400).json({ message: "Name and phone are required." });
  const contact = await Contact.create({ user: req.userId, name, phone, relationship, email });
  res.status(201).json(contact);
}));

router.put("/:id", asyncHandler(async (req, res) => {
  const contact = await Contact.findOneAndUpdate(
    { _id: req.params.id, user: req.userId },
    req.body,
    { new: true, runValidators: true }
  );
  if (!contact) return res.status(404).json({ message: "Contact not found." });
  res.json(contact);
}));

router.delete("/:id", asyncHandler(async (req, res) => {
  const contact = await Contact.findOneAndDelete({ _id: req.params.id, user: req.userId });
  if (!contact) return res.status(404).json({ message: "Contact not found." });
  res.json({ message: "Contact deleted." });
}));

export default router;
