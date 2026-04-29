import express from "express";
import Place from "../models/Place.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Get all places
router.get("/", async (req, res) => {
  const places = await Place.find();
  res.json(places);
});

// Add place (protected)
router.post("/", authMiddleware, async (req, res) => {
  const place = await Place.create(req.body);
  res.json(place);
});

export default router;