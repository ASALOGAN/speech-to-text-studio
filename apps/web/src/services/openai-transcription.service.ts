import type { OpenAITranscriptionModel } from "@/components/openai/ModelSelector";

export type TranscriptionResponse = {
  transcript: string;
  durationSeconds?: number;
  processingTimeMs?: number;
};

export const transcribeAudio = async (
  file: File,
  model: OpenAITranscriptionModel,
): Promise<TranscriptionResponse> => {
  const formData = new FormData();

  formData.append("file", file);
  formData.append("model", model);

  const response = await fetch("/openai/api/transcribe", {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const errorText = await response.text();

    throw new Error(errorText || "Failed to transcribe audio");
  }

  const data = (await response.json()) as TranscriptionResponse;

  return data;
};
