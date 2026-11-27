import fs from "fs/promises";
import path from "path";

const TRANSCRIPTION_FILE = "transcriptions.jsonl";

export const saveTranscription = async (
  transcription: unknown,
): Promise<void> => {
  const directory = path.join(process.cwd(), "data", "transcriptions");

  await fs.mkdir(directory, {
    recursive: true,
  });

  const filepath = path.join(directory, TRANSCRIPTION_FILE);

  await fs.appendFile(filepath, `${JSON.stringify(transcription)}\n`, "utf8");
};
