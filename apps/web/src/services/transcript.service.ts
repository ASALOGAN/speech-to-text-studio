export const copyTranscript = async (transcript: string) => {
  await navigator.clipboard.writeText(transcript);
};

export const downloadTranscriptTxt = (transcript: string) => {
  const blob = new Blob([transcript], {
    type: "text/plain;charset=utf-8",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "transcript.txt";

  link.click();

  URL.revokeObjectURL(url);
};

export const downloadTranscriptMd = (transcript: string) => {
  const markdown = `# Transcript

${transcript}`;

  const blob = new Blob([markdown], {
    type: "text/markdown;charset=utf-8",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "transcript.md";

  link.click();

  URL.revokeObjectURL(url);
};
