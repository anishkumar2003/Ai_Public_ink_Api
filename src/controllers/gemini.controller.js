import { generateTextFromGemini } from "../services/gemini.service.js";

export const generateText = async (req, res, next) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ message: "Prompt is required" });
    }

    const output = await generateTextFromGemini(prompt);
    res.json({ success: true, output });
  } catch (error) {
    next(error);
  }
};
