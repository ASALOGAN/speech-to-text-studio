import { Link } from "react-router";
import { Activity } from "lucide-react";

const CTASection = () => {
  return (
    <section className="pt-16 pb-8">
      <div className="bg-blue-50/50 border border-blue-100 rounded-3xl p-8 md:p-12 text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">
          Not Sure Which is better?
        </h2>

        <p className="text-slate-600 max-w-2xl mx-auto mb-8">
          Upload an audio sample and see the transcription side-by-side with
          processing time and precision accuracy.
        </p>

        <div className="flex justify-center">
          <Link
            to="/comparison"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition shadow-sm"
          >
            <Activity className="h-5 w-5" />
            Compare Engines
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
