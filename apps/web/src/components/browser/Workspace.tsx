import {
  Clipboard,
  Download,
  Languages,
  Mic,
  Square,
  Trash2,
} from "lucide-react";

type WorkspaceProps = {
  language: string;
  transcript: string;
  isListening: boolean;
  isSupported: boolean;
  onLanguageChange: (language: string) => void;
  onStartRecording: () => void;
  onStopRecording: () => void;
  onCopyTranscript: () => void;
  onDownloadText: () => void;
  onDownloadMarkdown: () => void;
  onClearTranscript: () => void;
};

const languages = [
  { code: "en-US", label: "English (US)" },
  { code: "en-GB", label: "English (UK)" },
];

const Workspace = ({
  language,
  transcript,
  isListening,
  isSupported,
  onLanguageChange,
  onStartRecording,
  onStopRecording,
  onCopyTranscript,
  onDownloadText,
  onDownloadMarkdown,
  onClearTranscript,
}: WorkspaceProps) => {
  return (
    <div className="space-y-6 mx-auto">
      {/* Page Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
        <div>
          <h1 className="text-4xl font-bold text-slate-900">Browser STT</h1>

          <p className="mt-2 max-w-2xl text-slate-600">
            Real-time speech-to-text using your browser's built-in Web Speech
            API.
          </p>
        </div>

        <div className="w-full lg:w-50 lg:ml-auto">
          <div className="relative">
            <Languages className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

            <select
              id="language"
              value={language}
              onChange={(event) => onLanguageChange(event.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-10 pr-4 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              {languages.map((languageOption) => (
                <option key={languageOption.code} value={languageOption.code}>
                  {languageOption.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Workspace */}
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        {/* Toolbar */}
        <div className="border-b border-slate-200 bg-slate-50 p-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Recording Controls */}
            <div className="flex flex-wrap gap-3">
              {!isListening ? (
                <button
                  type="button"
                  disabled={!isSupported}
                  onClick={onStartRecording}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 text-sm"
                >
                  <Mic className="h-4 w-4" />
                  Start Live Record
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onStopRecording}
                  className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 font-medium text-white transition hover:bg-red-700 text-sm"
                >
                  <Square className="h-4 w-4" />
                  Stop Recording
                </button>
              )}

              {isListening && (
                <div className="flex items-center gap-2 px-2 py-2 text-xs font-medium text-red-600">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
                  Listening active
                </div>
              )}
            </div>

            {/* Transcript Actions */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={!transcript.trim()}
                onClick={onCopyTranscript}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Clipboard className="h-4 w-4" />
                Copy
              </button>

              <button
                type="button"
                disabled={!transcript.trim()}
                onClick={onDownloadText}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Download className="h-4 w-4" />
                TXT
              </button>

              <button
                type="button"
                disabled={!transcript.trim()}
                onClick={onDownloadMarkdown}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Download className="h-4 w-4" />
                MD
              </button>

              <button
                type="button"
                disabled={!transcript.trim()}
                onClick={onClearTranscript}
                className="inline-flex items-center gap-2 rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Trash2 className="h-4 w-4" />
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* Transcript Area */}
        <div className="min-h-[350px]">
          {transcript.trim() ? (
            <div className="p-6 whitespace-pre-wrap break-words text-slate-700 leading-relaxed text-sm">
              {transcript}
            </div>
          ) : (
            <div className="flex min-h-[350px] items-center justify-center p-6">
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
                  <Mic className="h-8 w-8 text-slate-300" />
                </div>

                <h2 className="mb-2 text-xl font-semibold text-slate-700">
                  Ready to Transcribe
                </h2>

                <p className="max-w-xs text-slate-500 text-sm">
                  Click <strong>Start Live Record</strong> and begin speaking.
                  Your speech will be converted into text and displayed here in
                  real time.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Workspace;
