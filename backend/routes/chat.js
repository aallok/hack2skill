import express from "express";
const router = express.Router();

router.post("/", async (req, res) => {
  const { message } = req.body;
  res.json({
    reply: `You said: ${message}. (Gemini response will come here)`,
  });
});

export default router;
