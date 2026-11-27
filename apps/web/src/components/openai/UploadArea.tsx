import { FileAudio, Upload, X } from "lucide-react";

import { formatFileSize } from "@/utils/file.utils";

type UploadAreaProps = {
  selectedFile: File | null;
  onFileSelect: (file: File | null) => void;
  disabled?: boolean;
};

const SUPPORTED_FILE_TYPES = [
  "audio/mpeg",
  "audio/mp3",
  "audio/wav",
  "audio/x-wav",
  "audio/mp4",
  "audio/m4a",
  "audio/x-m4a",
  "audio/webm",
  "audio/ogg",
  "video/mp4",
];

const UploadArea = ({
  selectedFile,
  onFileSelect,
  disabled = false,
}: UploadAreaProps) => {
  const validateFile = (file: File) => {
    return SUPPORTED_FILE_TYPES.includes(file.type);
  };

  const handleFile = (file: File) => {
    if (disabled) {
      return;
    }

    if (!validateFile(file)) {
      alert(
        "Unsupported file format. Please upload MP3, WAV, M4A, WEBM, OGG, or MP4 files.",
      );

      return;
    }

    onFileSelect(file);
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) {
      return;
    }

    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    handleFile(file);
  };

  const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();

    if (disabled) {
      return;
    }

    const file = event.dataTransfer.files?.[0];

    if (!file) {
      return;
    }

    handleFile(file);
  };

  return (
    <div className="h-full w-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-slate-900">Upload Audio</h2>

        <p className="mt-1 text-sm text-slate-500">
          Upload an audio or video file for transcription.
        </p>
      </div>

      {!selectedFile ? (
        <label
          onDrop={handleDrop}
          onDragOver={(event) => event.preventDefault()}
          className={`flex min-h-[320px] w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition ${
            disabled
              ? "cursor-not-allowed border-slate-300 bg-slate-100 opacity-60"
              : "cursor-pointer border-slate-300 bg-slate-50 hover:border-blue-400 hover:bg-blue-50"
          }`}
        >
          <input
            type="file"
            accept=".mp3,.wav,.m4a,.webm,.ogg,.mp4,audio/*,video/mp4"
            className="hidden"
            disabled={disabled}
            onChange={handleInputChange}
          />

          <div className="rounded-2xl bg-blue-50 p-4">
            <Upload className="h-10 w-10 text-blue-600" />
          </div>

          <h3 className="mt-5 text-xl font-semibold text-slate-900">
            Drag & Drop Audio File
          </h3>

          <p className="mt-3 max-w-md text-sm text-slate-500">
            Supports MP3, WAV, M4A, WEBM, OGG, and MP4 files.
          </p>

          <p className="mt-6 text-sm font-medium text-blue-600">
            {disabled
              ? "Upload locked during transcription"
              : "Click anywhere to browse files"}
          </p>
        </label>
      ) : (
        <div
          className={`min-h-[320px] rounded-2xl border border-slate-200 p-6 ${
            disabled ? "bg-slate-100" : "bg-slate-50"
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="rounded-2xl bg-blue-100 p-4">
                <FileAudio className="h-6 w-6 text-blue-600" />
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  {selectedFile.name}
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  {formatFileSize(selectedFile.size)}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  {selectedFile.type || "Unknown"}
                </p>
              </div>
            </div>

            {!disabled && (
              <button
                type="button"
                onClick={() => onFileSelect(null)}
                className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-200 hover:text-slate-700"
                aria-label="Remove file"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>

          <div
            className={`mt-8 rounded-2xl border p-4 ${
              disabled
                ? "border-amber-200 bg-amber-50"
                : "border-green-200 bg-green-50"
            }`}
          >
            <p
              className={`font-medium ${
                disabled ? "text-amber-700" : "text-green-700"
              }`}
            >
              {disabled ? (
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 animate-pulse rounded-full bg-amber-500" />
                  <span>Transcription in progress</span>
                </div>
              ) : (
                "✓ File ready for transcription"
              )}
            </p>

            <p
              className={`mt-1 text-sm ${
                disabled ? "text-amber-600" : "text-green-600"
              }`}
            >
              {disabled
                ? "File changes are temporarily disabled until transcription completes."
                : "Your file has been validated and is ready to be processed."}
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  File Name
                </p>

                <p className="mt-1 break-all text-sm text-slate-900">
                  {selectedFile.name}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  File Size
                </p>

                <p className="mt-1 text-sm text-slate-900">
                  {formatFileSize(selectedFile.size)}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadArea;
