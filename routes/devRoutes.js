import express from "express";
import bcrypt from "bcrypt";

const router = express.Router();

// TEMP route to generate a hash
router.get("/hash/:password", async (req, res) => {
  const hash = await bcrypt.hash(req.params.password, 10);
  res.json({ password: req.params.password, hash });
});

export default router;
