export const calculateTranscriptionCost = (
  model: string,
  inputTokens: number,
  outputTokens: number,
): number => {
  let inputPricePerMillion = 0;
  let outputPricePerMillion = 0;

  switch (model) {
    case "gpt-4o-mini-transcribe-2025-12-15":
      inputPricePerMillion = 1.25;
      outputPricePerMillion = 5.0;
      break;

    case "gpt-4o-transcribe":
      inputPricePerMillion = 2.5;
      outputPricePerMillion = 10.0;
      break;

    default:
      return 0;
  }

  const inputCost = (inputTokens / 1_000_000) * inputPricePerMillion;

  const outputCost = (outputTokens / 1_000_000) * outputPricePerMillion;

  return Number((inputCost + outputCost).toFixed(8));
};
