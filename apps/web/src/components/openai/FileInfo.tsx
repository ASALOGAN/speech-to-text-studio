import { Loader2, Play } from "lucide-react";

import {
  formatDuration,
  formatFileSize,
  getDisplayFileType,
} from "@/utils/file.utils";

type FileInfoProps = {
  file: File | null;
  modelName: string;
  durationSeconds: number | null;
  estimatedCost: number | null;
  isTranscribing: boolean;
  onStartTranscription: () => void;
};

const FileInfo = ({
  file,
  modelName,
  durationSeconds,
  estimatedCost,
  isTranscribing,
  onStartTranscription,
}: FileInfoProps) => {
  if (!file) {
    return null;
  }

  const canTranscribe = !isTranscribing && durationSeconds !== null;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            File Information
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Review details before starting transcription.
          </p>
        </div>
        <button
          type="button"
          disabled={!canTranscribe}
          onClick={onStartTranscription}
          className="
    flex items-center justify-center gap-2
    rounded-xl px-5 py-3
    text-sm font-medium text-white
    transition-all duration-300
    bg-blue-600 hover:bg-blue-700
    disabled:cursor-not-allowed
    disabled:bg-slate-400
    disabled:shadow-none
  "
        >
          {isTranscribing ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Transcribing...
            </>
          ) : (
            <>
              <Play className="h-4 w-4" />
              {durationSeconds === null
                ? "Loading File..."
                : "Start Transcription"}
            </>
          )}
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            File Name
          </p>

          <p className="mt-2 break-all text-sm font-medium text-slate-900">
            {file.name}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            File Size
          </p>

          <p className="mt-2 text-sm font-medium text-slate-900">
            {formatFileSize(file.size)}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            File Type
          </p>

          <p className="mt-2 text-sm font-medium text-slate-900">
            {getDisplayFileType(file)}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Model
          </p>

          <p className="mt-2 text-sm font-medium text-slate-900">{modelName}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Duration
          </p>

          <p className="mt-2 text-sm font-medium text-slate-900">
            {formatDuration(durationSeconds)}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Estimated Cost
          </p>

          <p className="mt-2 text-sm font-medium text-green-700">
            {estimatedCost !== null
              ? `$${estimatedCost.toFixed(4)}`
              : "Calculating..."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FileInfo;
