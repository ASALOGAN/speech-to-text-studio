import { useEffect, useRef, useState } from "react";

import Workspace from "@/components/browser/Workspace";
import BrowserSupport from "@/components/browser/BrowserSupport";

const BrowserTranscriptionPage = () => {
  const [language, setLanguage] = useState("en-US");
  const [finalTranscript, setFinalTranscript] = useState("");
  const [interimTranscript, setInterimTranscript] = useState("");
  const [isListening, setIsListening] = useState(false);

  const recognitionRef = useRef<SpeechRecognition | null>(null);

  const isSupported =
    typeof window !== "undefined" &&
    !!(window.SpeechRecognition || window.webkitSpeechRecognition);

  const transcript = `${finalTranscript} ${interimTranscript}`.trim();

  useEffect(() => {
    if (!isSupported) {
      return;
    }

    const SpeechRecognitionConstructor =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognitionConstructor) {
      return;
    }

    const recognition = new SpeechRecognitionConstructor();

    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onend = () => {
      setIsListening(false);
      setInterimTranscript("");
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event);
      setIsListening(false);
    };

    recognition.onresult = (event) => {
      let finalText = "";
      let interimText = "";

      for (
        let index = event.resultIndex;
        index < event.results.length;
        index++
      ) {
        const result = event.results[index];

        if (result.isFinal) {
          finalText += result[0].transcript;
        } else {
          interimText += result[0].transcript;
        }
      }

      if (finalText) {
        setFinalTranscript((previousTranscript) =>
          `${previousTranscript} ${finalText}`.trim(),
        );
      }

      setInterimTranscript(interimText);
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.stop();
      recognitionRef.current = null;
    };
  }, [isSupported]);

  const startRecording = () => {
    if (!recognitionRef.current || isListening) {
      return;
    }

    try {
      recognitionRef.current.lang = language;
      recognitionRef.current.start();
    } catch (error) {
      console.error("Failed to start speech recognition:", error);
    }
  };

  const stopRecording = () => {
    // Update UI immediately
    setIsListening(false);

    try {
      recognitionRef.current?.stop();
    } catch (error) {
      console.error("Failed to stop speech recognition:", error);
    }
  };

  const clearTranscript = () => {
    setFinalTranscript("");
    setInterimTranscript("");
  };

  const copyTranscript = async () => {
    if (!transcript.trim()) {
      return;
    }

    await navigator.clipboard.writeText(transcript);
  };

  const downloadText = () => {
    if (!transcript.trim()) {
      return;
    }

    const blob = new Blob([transcript], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = `transcript-${Date.now()}.txt`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const downloadMarkdown = () => {
    if (!transcript.trim()) {
      return;
    }

    const markdown = `# Transcript

${transcript}
`;

    const blob = new Blob([markdown], {
      type: "text/markdown;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = `transcript-${Date.now()}.md`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8 py-12">
      <Workspace
        language={language}
        transcript={transcript}
        isListening={isListening}
        isSupported={isSupported}
        onLanguageChange={setLanguage}
        onStartRecording={startRecording}
        onStopRecording={stopRecording}
        onCopyTranscript={copyTranscript}
        onDownloadText={downloadText}
        onDownloadMarkdown={downloadMarkdown}
        onClearTranscript={clearTranscript}
      />

      <BrowserSupport isSupported={isSupported} />
    </div>
  );
};

export default BrowserTranscriptionPage;
