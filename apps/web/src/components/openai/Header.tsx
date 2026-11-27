import { FileAudio, Sparkles } from "lucide-react";
import { motion } from "motion/react";

const Header = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <div>
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-medium text-teal-700">
          <Sparkles className="h-4 w-4" />
          OpenAI Transcription Models
        </div>

        <h1 className="text-4xl font-bold tracking-tight text-slate-900">
          OpenAI Transcription
        </h1>

        <p className="mt-3 max-w-3xl text-lg text-slate-600">
          Upload audio files and generate highly accurate transcripts using
          OpenAI's speech-to-text models. Supports multiple audio formats,
          automatic language detection, punctuation, and speaker-friendly
          transcription output.
        </p>
      </div>

      {/* Supported Models */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-green-50 p-3">
              <FileAudio className="h-5 w-5 text-green-600" />
            </div>

            <div>
              <h3 className="font-semibold text-slate-900">
                GPT-4o Mini Transcribe
              </h3>

              <p className="mt-1 text-sm text-slate-600">
                Fast and cost-effective transcription.
              </p>

              <p className="mt-3 text-sm font-medium text-green-700">
                Cost: $0.003 / minute
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-teal-50 p-3">
              <Sparkles className="h-5 w-5 text-teal-600" />
            </div>

            <div>
              <h3 className="font-semibold text-slate-900">
                GPT-4o Transcribe
              </h3>

              <p className="mt-1 text-sm text-slate-600">
                Highest transcription quality and accuracy.
              </p>

              <p className="mt-3 text-sm font-medium text-teal-700">
                Cost: $0.006 / minute
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Header;
