import { CheckCircle2 } from "lucide-react";

export type OpenAITranscriptionModel =
  | "gpt-4o-mini-transcribe-2025-12-15"
  | "gpt-4o-transcribe";

type ModelSelectorProps = {
  selectedModel: OpenAITranscriptionModel;
  onModelChange: (model: OpenAITranscriptionModel) => void;
  disabled?: boolean;
};

const models = [
  {
    id: "gpt-4o-mini-transcribe-2025-12-15" as const,
    name: "GPT-4o Mini Transcribe",
  },
  {
    id: "gpt-4o-transcribe" as const,
    name: "GPT-4o Transcribe",
  },
];

const ModelSelector = ({
  selectedModel,
  onModelChange,
  disabled = false,
}: ModelSelectorProps) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-slate-900">
          Model Selection
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Choose the transcription model.
        </p>
      </div>

      <div className="space-y-3">
        {models.map((model) => {
          const isSelected = selectedModel === model.id;

          return (
            <button
              key={model.id}
              type="button"
              disabled={disabled}
              onClick={() => onModelChange(model.id)}
              className={`w-full rounded-2xl border p-4 text-left transition-all ${
                isSelected
                  ? "border-blue-500 bg-blue-50"
                  : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
              } ${disabled ? "cursor-not-allowed opacity-60" : ""}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-slate-900">{model.name}</h3>
                </div>

                {isSelected && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-blue-600" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {disabled && (
        <div className="mt-4 flex items-center gap-2 text-xs font-medium text-amber-700">
          <div className="h-2 w-2 animate-pulse rounded-full bg-amber-500" />
          <span>
            Model selection is locked while transcription is in progress.
          </span>
        </div>
      )}
 
    </div>
  );
};

export default ModelSelector;
