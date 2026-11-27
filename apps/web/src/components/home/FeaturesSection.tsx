import { Activity, Mic, UploadCloud } from "lucide-react";
import { motion } from "motion/react";

const FeaturesSection = () => {
  return (
    <section className="pt-8">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* Browser STT */}
        <motion.div
          className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Mic className="h-5 w-5 text-blue-600" />
          </div>

          <h3 className="text-lg font-semibold text-slate-900 mb-2">
            Browser STT
          </h3>

          <p className="text-sm text-slate-600 mb-4">
            Real-time speech recognition using the browser's Web Speech API.
          </p>

          <span className="inline-flex items-center rounded-full bg-blue-50 border border-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
            Free
          </span>
        </motion.div>

        {/* OpenAI Transcribe */}
        <motion.div
          className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <div className="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center mx-auto mb-4">
            <UploadCloud className="h-5 w-5 text-teal-600" />
          </div>

          <h3 className="text-lg font-semibold text-slate-900 mb-2">
            OpenAI Transcribe
          </h3>

          <p className="text-sm text-slate-600 mb-4">
            AI-powered transcription using GPT-4o Mini and GPT-4o Transcribe.
          </p>

          <span className="inline-flex items-center rounded-full bg-teal-50 border border-teal-100 px-3 py-1 text-xs font-medium text-teal-700">
            $0.003 - $0.006 / min
          </span>
        </motion.div>

        {/* Comparison Center */}
        <motion.div
          className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Activity className="h-5 w-5 text-slate-600" />
          </div>

          <h3 className="text-lg font-semibold text-slate-900 mb-2">
            Comparison Center
          </h3>

          <p className="text-sm text-slate-600 mb-4">
            Compare cost, speed, accuracy, and supported workflows.
          </p>

          <span className="inline-flex items-center rounded-full bg-slate-100 border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700">
            Side-by-Side Analysis
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
