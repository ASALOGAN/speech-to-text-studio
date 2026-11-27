import {
  ArrowRight,
  Check,
  FileAudio,
  FileText,
  Globe,
  Mic,
  Sparkles,
  X,
} from "lucide-react";
import { motion } from "motion/react";

const UnderstandingSTTSection = () => {
  return (
    <section className="pt-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Understanding Speech-To-Text (STT)
          </h2>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Browser STT */}
            <div className="p-8 md:border-r border-slate-200">
              <div className="flex items-center gap-3 mb-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
                  <Mic className="h-6 w-6 text-blue-600" />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Browser STT
                  </h3>

                  <p className="text-sm text-slate-500">
                    Real-Time Speech Recognition
                  </p>
                </div>
              </div>

              {/* Flow */}
              <div className="mb-8">
                <div className="flex items-center justify-center gap-2 md:gap-4">
                  <div className="flex flex-col items-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-200 bg-blue-50">
                      <Mic className="h-7 w-7 text-blue-600" />
                    </div>

                    <span className="mt-2 text-xs font-medium text-slate-600">
                      Microphone
                    </span>
                  </div>

                  <ArrowRight className="h-5 w-5 text-slate-400 shrink-0" />

                  <div className="flex flex-col items-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-200 bg-blue-50">
                      <Globe className="h-7 w-7 text-blue-600" />
                    </div>

                    <span className="mt-2 text-xs font-medium text-slate-600">
                      Browser
                    </span>
                  </div>

                  <ArrowRight className="h-5 w-5 text-slate-400 shrink-0" />

                  <div className="flex flex-col items-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-green-200 bg-green-50">
                      <FileText className="h-7 w-7 text-green-600" />
                    </div>

                    <span className="mt-2 text-xs font-medium text-slate-600">
                      Transcript
                    </span>
                  </div>
                </div>
              </div>

              {/* Pros */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-green-500 shrink-0" />
                  <span className="text-slate-700">Fast</span>
                </div>

                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-green-500 shrink-0" />
                  <span className="text-slate-700">Free</span>
                </div>

                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-green-500 shrink-0" />
                  <span className="text-slate-700">Real-time</span>
                </div>
              </div>

              {/* Cons */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-3">
                  <X className="h-5 w-5 text-red-400 shrink-0" />
                  <span className="text-slate-600">Less accurate</span>
                </div>

                <div className="flex items-center gap-3">
                  <X className="h-5 w-5 text-red-400 shrink-0" />
                  <span className="text-slate-600">Browser dependent</span>
                </div>
              </div>
            </div>

            {/* OpenAI Transcription */}
            <div className="p-8">
              <div className="flex items-center gap-3 mb-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50">
                  <Sparkles className="h-6 w-6 text-teal-600" />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    OpenAI Transcription
                  </h3>

                  <p className="text-sm text-slate-500">
                    GPT-4o Mini & GPT-4o Transcribe
                  </p>
                </div>
              </div>

              {/* Flow */}
              <div className="mb-8">
                <div className="flex items-center justify-center gap-2 md:gap-4">
                  <div className="flex flex-col items-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-teal-200 bg-teal-50">
                      <FileAudio className="h-7 w-7 text-teal-600" />
                    </div>

                    <span className="mt-2 text-xs font-medium text-slate-600">
                      Audio File
                    </span>
                  </div>

                  <ArrowRight className="h-5 w-5 text-slate-400 shrink-0" />

                  <div className="flex flex-col items-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-teal-200 bg-teal-50">
                      <Sparkles className="h-7 w-7 text-teal-600" />
                    </div>

                    <span className="mt-2 text-xs font-medium text-slate-600">
                      GPT-4o
                    </span>
                  </div>

                  <ArrowRight className="h-5 w-5 text-slate-400 shrink-0" />

                  <div className="flex flex-col items-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-green-200 bg-green-50">
                      <FileText className="h-7 w-7 text-green-600" />
                    </div>

                    <span className="mt-2 text-xs font-medium text-slate-600">
                      Transcript
                    </span>
                  </div>
                </div>
              </div>

              {/* Pros */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-green-500 shrink-0" />
                  <span className="text-slate-700">Accurate</span>
                </div>

                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-green-500 shrink-0" />
                  <span className="text-slate-700">Better punctuation</span>
                </div>

                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-green-500 shrink-0" />
                  <span className="text-slate-700">Long audio support</span>
                </div>
              </div>

              {/* Cons */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-3">
                  <X className="h-5 w-5 text-red-400 shrink-0" />
                  <span className="text-slate-600">API Cost</span>
                </div>

                <div className="flex items-center gap-3">
                  <X className="h-5 w-5 text-red-400 shrink-0" />
                  <span className="text-slate-600">Slower</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default UnderstandingSTTSection;
