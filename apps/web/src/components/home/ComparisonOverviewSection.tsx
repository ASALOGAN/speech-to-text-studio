import {  DollarSign, Mic, Sparkles } from "lucide-react";
import { motion } from "motion/react";

const ComparisonOverviewSection = () => {
  return (
    <section className="pt-8">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">
          Compare Transcription Engines
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Browser STT */}
        <motion.div
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
              <Mic className="h-6 w-6 text-blue-600" />
            </div>

            <div>
              <h3 className="font-bold text-slate-900">Browser STT</h3>

              <p className="text-sm text-slate-500">Web Speech API</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-slate-600">Cost</span>
              <span className="font-semibold text-green-600">Free</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-600">Speed</span>
              <span className="font-semibold text-blue-600">Real-Time</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-600">Accuracy</span>
              <span className="font-semibold text-amber-600">Medium</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-600">Audio Upload</span>
              <span className="font-semibold text-red-500">No</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-600">Best For</span>
              <span className="font-semibold text-slate-700">Live Speech</span>
            </div>
          </div>
        </motion.div>

        {/* GPT-4o Mini */}
        <motion.div
          className="rounded-3xl border-2 border-green-200 bg-white p-6 shadow-sm"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>

              <div>
                <h3 className="font-bold text-slate-900">GPT-4o Mini</h3>

                <p className="text-sm text-slate-500">Transcribe</p>
              </div>
            </div>

            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
              Best Value
            </span>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-slate-600">Cost</span>
              <span className="font-semibold text-green-600">~$0.003/min</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-600">Speed</span>
              <span className="font-semibold text-slate-700">Fast</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-600">Accuracy</span>
              <span className="font-semibold text-green-600">High</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-600">Audio Upload</span>
              <span className="font-semibold text-green-600">Yes</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-600">Best For</span>
              <span className="font-semibold text-slate-700">Meetings</span>
            </div>
          </div>
        </motion.div>

        {/* GPT-4o */}
        <motion.div
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50">
              <Sparkles className="h-6 w-6 text-teal-600" />
            </div>

            <div>
              <h3 className="font-bold text-slate-900">GPT-4o Transcribe</h3>

              <p className="text-sm text-slate-500">Highest Accuracy</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-slate-600">Cost</span>
              <span className="font-semibold text-teal-600">~$0.006/min</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-600">Speed</span>
              <span className="font-semibold text-slate-700">Fast</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-600">Accuracy</span>
              <span className="font-semibold text-teal-600">Very High</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-600">Audio Upload</span>
              <span className="font-semibold text-green-600">Yes</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-600">Best For</span>
              <span className="font-semibold text-slate-700">Interviews</span>
            </div>
          </div>
        </motion.div>
      </div>


    </section>
  );
};

export default ComparisonOverviewSection;
