import {
  AlertCircle,
  BadgeCheck,
  CircleAlert,
  Globe,
  Info,
  Monitor,
} from "lucide-react";

type BrowserSupportProps = {
  isSupported: boolean;
};

const BrowserSupport = ({ isSupported }: BrowserSupportProps) => {
  const getBrowserInfo = () => {
    const userAgent = navigator.userAgent;

    if (userAgent.includes("Edg/")) {
      const version = userAgent.match(/Edg\/([\d.]+)/)?.[1];

      return {
        name: "Microsoft Edge",
        version,
        support: "Supported",
        supportColor: "text-green-600",
      };
    }

    if (
      userAgent.includes("Chrome") &&
      !userAgent.includes("Edg")
    ) {
      const version = userAgent.match(/Chrome\/([\d.]+)/)?.[1];

      return {
        name: "Google Chrome",
        version,
        support: "Recommended",
        supportColor: "text-green-600",
      };
    }

    if (
      userAgent.includes("Safari") &&
      !userAgent.includes("Chrome")
    ) {
      const version = userAgent.match(/Version\/([\d.]+)/)?.[1];

      return {
        name: "Safari",
        version,
        support: "Partial Support",
        supportColor: "text-amber-600",
      };
    }

    if (userAgent.includes("Firefox")) {
      const version = userAgent.match(/Firefox\/([\d.]+)/)?.[1];

      return {
        name: "Firefox",
        version,
        support: "Limited",
        supportColor: "text-red-500",
      };
    }

    return {
      name: "Unknown Browser",
      version: "",
      support: "Unknown",
      supportColor: "text-slate-500",
    };
  };

  const browser = getBrowserInfo();

  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      {/* Header */}
      <div className="border-b border-slate-200 px-6 py-4">
        <div className="flex items-center gap-3">
          <Monitor className="h-5 w-5 text-blue-600" />

          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Browser Support
            </h2>

            <p className="text-sm text-slate-500">
              Web Speech API compatibility and limitations
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6 p-6">
        {/* Speech Recognition Status */}
        <div
          className={`rounded-2xl border p-4 ${
            isSupported
              ? "border-green-200 bg-green-50"
              : "border-red-200 bg-red-50"
          }`}
        >
          <div className="flex items-start gap-3">
            {isSupported ? (
              <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
            ) : (
              <CircleAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            )}

            <div>
              <h3
                className={`font-semibold ${
                  isSupported
                    ? "text-green-800"
                    : "text-red-800"
                }`}
              >
                {isSupported
                  ? "Speech Recognition Supported"
                  : "Speech Recognition Not Supported"}
              </h3>

              <p
                className={`mt-1 text-sm ${
                  isSupported
                    ? "text-green-700"
                    : "text-red-700"
                }`}
              >
                {isSupported
                  ? "Your browser supports Browser STT."
                  : "Your browser does not support the Web Speech API."}
              </p>
            </div>
          </div>
        </div>

        {/* Current Browser */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center gap-3">
            <Globe className="h-5 w-5 text-blue-600" />

            <div>
              <h3 className="font-semibold text-slate-900">
                Current Browser
              </h3>

              <p className="text-sm text-slate-600">
                {browser.name}
                {browser.version && ` ${browser.version}`}
              </p>

              <p
                className={`mt-1 text-sm font-medium ${browser.supportColor}`}
              >
                Status: {browser.support}
              </p>
            </div>
          </div>
        </div>

        {/* Browser Compatibility */}
        <div>
          <h3 className="mb-4 font-semibold text-slate-900">
            Browser Compatibility
          </h3>

          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <div className="grid grid-cols-2 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900">
              <div>Browser</div>
              <div>Status</div>
            </div>

            <div className="divide-y divide-slate-200">
              <div className="grid grid-cols-2 px-4 py-3">
                <span>Google Chrome</span>
                <span className="font-medium text-green-600">
                  Recommended
                </span>
              </div>

              <div className="grid grid-cols-2 px-4 py-3">
                <span>Microsoft Edge</span>
                <span className="font-medium text-green-600">
                  Supported
                </span>
              </div>

              <div className="grid grid-cols-2 px-4 py-3">
                <span>Safari</span>
                <span className="font-medium text-amber-600">
                  Partial Support
                </span>
              </div>

              <div className="grid grid-cols-2 px-4 py-3">
                <span>Firefox</span>
                <span className="font-medium text-red-500">
                  Limited
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Limitations */}
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />

            <div>
              <h3 className="font-semibold text-amber-900">
                Browser STT Limitations
              </h3>

              <ul className="mt-2 space-y-1 text-sm text-amber-800">
                <li>• Live microphone transcription only</li>
                <li>• Cannot process uploaded audio files</li>
                <li>• Accuracy varies by browser</li>
                <li>• Performance depends on network quality</li>
                <li>• Long sessions may stop automatically</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Recommendation */}
        <div className="rounded-2xl border border-blue-200 bg-blue-50 p-4">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

            <div>
              <h3 className="font-semibold text-blue-900">
                Recommendation
              </h3>

              <p className="mt-1 text-sm text-blue-800">
                Use Google Chrome for the best real-time transcription
                experience. If you need audio file uploads, higher
                accuracy, or multilingual transcription, use OpenAI
                Transcription models.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrowserSupport;