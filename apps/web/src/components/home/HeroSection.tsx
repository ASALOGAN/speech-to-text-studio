import { Link } from "react-router";
import { Mic, UploadCloud, Activity } from "lucide-react";
import { motion } from "motion/react";

const HeroSection = () => {
  return (
    <motion.section
      className="text-center space-y-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
          Convert Speech Into Text Using
          <br />
          Browser STT or OpenAI Transcription Models
        </h1>
      </div>
      

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
        <Link
          to="/browser-transcription"
          className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition shadow-sm"
        >
          <Mic className="h-5 w-5" />
          Browser STT
        </Link>

        <Link
          to="/openai-whisper"
          className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 bg-teal-600 text-white font-medium rounded-xl hover:bg-teal-700 transition shadow-sm"
        >
          <UploadCloud className="h-5 w-5" />
          OpenAI Transcription
        </Link>

        <Link
          to="/comparison"
          className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 bg-white border border-slate-200 text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition shadow-sm"
        >
          <Activity className="h-5 w-5" />
          Compare Engine
        </Link>
      </div>
    </motion.section>
  );
};

export default HeroSection;
