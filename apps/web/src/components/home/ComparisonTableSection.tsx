import {
  AudioLines,
  BadgeDollarSign,
  Globe,
  Languages,
  PenSquare,
  Target,
} from "lucide-react";
import { motion } from "motion/react";

const comparisons = [
  {
    icon: AudioLines,
    title: "Audio Input Method",
    browser:
      "Supports live microphone transcription only. Cannot process uploaded audio or video files.",
    openai:
      "Supports uploaded audio files including MP3, WAV, M4A, MP4, and other common formats.",
  },
  {
    icon: Target,
    title: "Accuracy & Quality",
    browser:
      "Good for basic dictation but struggles with accents, noisy environments, and multiple speakers.",
    openai:
      "Much higher accuracy with better handling of accents, background noise, and conversational speech.",
  },
  {
    icon: Languages,
    title: "Language Support",
    browser: "Language support depends on the browser and operating system.",
    openai:
      "Strong multilingual transcription with support for a large number of languages.",
  },
  {
    icon: Globe,
    title: "Browser Compatibility",
    browser:
      "Behavior varies between Chrome, Edge, Safari, and Firefox. Some browsers may not fully support speech recognition.",
    openai:
      "Consistent results because transcription runs on OpenAI servers rather than inside the browser.",
  },
  {
    icon: PenSquare,
    title: "Formatting & Punctuation",
    browser:
      "May produce inconsistent capitalization and punctuation depending on browser implementation.",
    openai:
      "Produces better punctuation, capitalization, sentence structure, and readability.",
  },
  {
    icon: BadgeDollarSign,
    title: "Cost & Setup",
    browser: "Completely free with no backend processing costs.",
    openai:
      "Paid usage. GPT-4o Mini Transcribe (~$0.003/min) and GPT-4o Transcribe (~$0.006/min).",
  },
];

const ComparisonTableSection = () => {
  return (
    <section className="pt-8">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">
          Detailed Comparison
        </h2>
      </div>

      <div className="space-y-6">
        {comparisons.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5 text-blue-600" />

                  <h3 className="font-semibold text-slate-900">{item.title}</h3>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Browser STT */}
                <div className="p-6 lg:border-r border-slate-200">
                  <h4 className="font-semibold text-blue-600 mb-3">
                    Browser STT
                  </h4>

                  <p className="text-slate-600 leading-relaxed">
                    {item.browser}
                  </p>
                </div>

                {/* OpenAI */}
                <div className="p-6">
                  <h4 className="font-semibold text-teal-600 mb-3">
                    OpenAI Transcription
                  </h4>

                  <p className="text-slate-600 leading-relaxed">
                    {item.openai}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default ComparisonTableSection;
