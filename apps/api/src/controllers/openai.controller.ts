import type { Request, Response } from "express";

import { transcribeAudio } from "../services/openai.service.js";

export const transcribe = async (request: Request, response: Response) => {
  try {
    const file = request.file;
    const model = request.body.model;

    if (!file) {
      return response.status(400).json({
        error: "No file uploaded",
      });
    }

    if (!model) {
      return response.status(400).json({
        error: "No model provided",
      });
    }

    const result = await transcribeAudio(file.buffer, file.originalname, model);

    return response.status(200).json(result);
  } catch (error) {
    console.error("OpenAI transcription failed:", error);

    return response.status(500).json({
      error: "Failed to transcribe audio",
    });
  }
};
