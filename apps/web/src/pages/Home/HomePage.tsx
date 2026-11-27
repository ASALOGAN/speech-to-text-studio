import HeroSection from "../../components/home/HeroSection";
import UnderstandingSTTSection from "@/components/home/UnderstandingSTTSection";
import ComparisonOverviewSection from "../../components/home/ComparisonOverviewSection";
import ComparisonTableSection from "../../components/home/ComparisonTableSection";
import CTASection from "@/components/home/CTASection";
import FeaturesSection from "@/components/home/FeaturesSection";

const HomePage = () => {
  return (
    <div className="mx-auto max-w-5xl space-y-16 py-12">
      <HeroSection />

      <FeaturesSection />

      <UnderstandingSTTSection />

      <ComparisonOverviewSection />

      <ComparisonTableSection />

      <CTASection />
    </div>
  );
};

export default HomePage;
