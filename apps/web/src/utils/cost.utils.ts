import type { OpenAITranscriptionModel } from "@/components/openai/ModelSelector";

export const calculateEstimatedCost = (
  durationSeconds: number,
  model: OpenAITranscriptionModel,
) => {
  const minutes = durationSeconds / 60;

  const pricePerMinute =
    model === "gpt-4o-mini-transcribe-2025-12-15" ? 0.003 : 0.006;

  return minutes * pricePerMinute;
};
