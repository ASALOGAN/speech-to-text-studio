import { Clipboard, Download, FileText, Trash2, Loader2 } from "lucide-react";

type WorkspaceProps = {
  transcript: string;
  error: string;
  isTranscribing: boolean;
  onCopy: () => void;
  onDownloadTxt: () => void;
  onDownloadMd: () => void;
  onClear: () => void;
};

const Workspace = ({
  transcript,
  error,
  isTranscribing,
  onCopy,
  onDownloadTxt,
  onDownloadMd,
  onClear,
}: WorkspaceProps) => {
  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-slate-50 p-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Transcript Workspace
          </h2>

          <p className="text-sm text-slate-500">
            View, copy, and export transcription results.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onCopy}
            disabled={!transcript}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Clipboard className="h-4 w-4" />
            Copy
          </button>

          <button
            type="button"
            onClick={onDownloadTxt}
            disabled={!transcript}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            TXT
          </button>

          <button
            type="button"
            onClick={onDownloadMd}
            disabled={!transcript}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FileText className="h-4 w-4" />
            MD
          </button>

          <button
            type="button"
            onClick={onClear}
            disabled={!transcript}
            className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Trash2 className="h-4 w-4" />
            Clear
          </button>
        </div>
      </div>

      <div className="min-h-[500px] p-6">
        {isTranscribing ? (
          <div className="flex h-[450px] flex-col items-center justify-center text-center">
            <Loader2 className="h-10 w-10 animate-spin text-blue-600" />

            <h3 className="mt-4 text-xl font-semibold text-slate-900">
              Transcribing Audio
            </h3>

            <p className="mt-2 text-slate-500">
              OpenAI is processing your audio file...
            </p>
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
            <h3 className="font-semibold text-red-700">Transcription Failed</h3>

            <p className="mt-2 text-red-600">{error}</p>
          </div>
        ) : transcript ? (
          <div className="whitespace-pre-wrap break-words rounded-2xl border border-slate-200 bg-slate-50 p-6 text-slate-800">
            {transcript}
          </div>
        ) : (
          <div className="flex h-[450px] flex-col items-center justify-center text-center">
            <h3 className="text-2xl font-semibold text-slate-700">
              No Transcript Yet
            </h3>

            <p className="mt-3 max-w-md text-slate-500">
              Upload an audio file, review the details, and start transcription
              to see results here.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Workspace;
