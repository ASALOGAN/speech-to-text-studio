import { useEffect, useMemo, useState } from "react";

import FileInfo from "@/components/openai/FileInfo";
import Header from "@/components/openai/Header";
import ModelSelector, {
  type OpenAITranscriptionModel,
} from "@/components/openai/ModelSelector";
import UploadArea from "@/components/openai/UploadArea";
import Workspace from "@/components/openai/Workspace";

import { getAudioDuration } from "@/services/audio.service";
import { transcribeAudio } from "@/services/openai-transcription.service";

import {
  copyTranscript,
  downloadTranscriptMd,
  downloadTranscriptTxt,
} from "@/services/transcript.service";

import { calculateEstimatedCost } from "@/utils/cost.utils";

const OpenAIPage = () => {
  const [selectedModel, setSelectedModel] = useState<OpenAITranscriptionModel>(
    "gpt-4o-mini-transcribe-2025-12-15",
  );

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [durationSeconds, setDurationSeconds] = useState<number | null>(null);
  const [transcript, setTranscript] = useState("");
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [error, setError] = useState("");

  const handleFileSelect = (file: File | null) => {
    if (isTranscribing) {
      return;
    }

    setSelectedFile(file);
    setDurationSeconds(null);
  };

  useEffect(() => {
    if (!selectedFile) {
      return;
    }

    getAudioDuration(selectedFile)
      .then(setDurationSeconds)
      .catch((error) => {
        console.error("Failed to load audio metadata:", error);
      });
  }, [selectedFile]);

  const estimatedCost = useMemo(() => {
    if (durationSeconds === null) {
      return null;
    }

    return calculateEstimatedCost(durationSeconds, selectedModel);
  }, [durationSeconds, selectedModel]);

  const modelName =
    selectedModel === "gpt-4o-mini-transcribe-2025-12-15"
      ? "GPT-4o Mini Transcribe"
      : "GPT-4o Transcribe";

  const startTranscription = async () => {
    if (!selectedFile || isTranscribing || durationSeconds === null) {
      return;
    }

    setError("");
    setTranscript("");
    setIsTranscribing(true);

    try {
      // Add timeout of 6 seconds before actually starting transcription
      // await new Promise((resolve) => setTimeout(resolve, 6000));

      const result = await transcribeAudio(selectedFile, selectedModel);

      setTranscript(result.transcript);
    } catch (error) {
      console.error("Transcription failed:", error);

      setError(
        error instanceof Error ? error.message : "Failed to transcribe audio.",
      );
    } finally {
      setIsTranscribing(false);
    }
  };

  const handleCopyTranscript = async () => {
    if (!transcript.trim()) {
      return;
    }

    await copyTranscript(transcript);
  };

  const handleDownloadTxt = () => {
    if (!transcript.trim()) {
      return;
    }

    downloadTranscriptTxt(transcript);
  };

  const handleDownloadMd = () => {
    if (!transcript.trim()) {
      return;
    }

    downloadTranscriptMd(transcript);
  };

  const handleClearTranscript = () => {
    if (isTranscribing) {
      return;
    }

    setTranscript("");
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8 py-12">
      <Header />

      <section className="grid gap-6 lg:grid-cols-[1fr_2fr]">
        <ModelSelector
          selectedModel={selectedModel}
          onModelChange={setSelectedModel}
          disabled={isTranscribing}
        />

        <UploadArea
          selectedFile={selectedFile}
          onFileSelect={handleFileSelect}
          disabled={isTranscribing}
        />
      </section>

      <FileInfo
        file={selectedFile}
        modelName={modelName}
        durationSeconds={durationSeconds}
        estimatedCost={estimatedCost}
        isTranscribing={isTranscribing}
        onStartTranscription={startTranscription}
      />

      <Workspace
        transcript={transcript}
        error={error}
        isTranscribing={isTranscribing}
        onCopy={handleCopyTranscript}
        onDownloadTxt={handleDownloadTxt}
        onDownloadMd={handleDownloadMd}
        onClear={handleClearTranscript}
      />
    </div>
  );
};

export default OpenAIPage;
