import OpenAI, { toFile } from "openai";

import { calculateTranscriptionCost } from "../utils/openai-pricing.utils.js";
import { saveTranscription } from "../utils/transcription-storage.utils.js";

export type TranscriptionResult = {
  transcript: string;

  model: string;

  fileName: string;
  fileSizeBytes: number;

  totalTokens: number;
  audioTokens: number;
  outputTokens: number;

  estimatedCostUsd: number;

  processingTimeMs: number;

  createdAt: string;
};

export const transcribeAudio = async (
  fileBuffer: Buffer,
  fileName: string,
  model: string,
): Promise<TranscriptionResult> => {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not configured");
  }

  const startTime = Date.now();

  const openai = new OpenAI({
    apiKey,
  });

  const file = await toFile(fileBuffer, fileName);

  const response = await openai.audio.transcriptions.create({
    file,
    model,
  });

  console.log("OpenAI Transcription Response:");
  console.dir(response, { depth: null });

  const usage =
    response.usage && "total_tokens" in response.usage ? response.usage : null;

  const audioTokens = usage?.input_token_details?.audio_tokens ?? 0;

  const outputTokens = usage?.output_tokens ?? 0;

  const totalTokens = usage?.total_tokens ?? 0;

  const processingTimeMs = Date.now() - startTime;

  const estimatedCostUsd = calculateTranscriptionCost(
    model,
    audioTokens,
    outputTokens,
  );

  const result: TranscriptionResult = {
    transcript: response.text,

    model,

    fileName,
    fileSizeBytes: fileBuffer.length,

    totalTokens,
    audioTokens,
    outputTokens,

    estimatedCostUsd,

    processingTimeMs,

    createdAt: new Date().toISOString(),
  };

  await saveTranscription(result);

  return result;
};
