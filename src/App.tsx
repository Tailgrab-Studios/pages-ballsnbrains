import ExitIntentModal from "./components/ExitIntentModal/ExitIntentModal";
import { useExitIntent } from "./hooks/useExitIntent";
import { useScrollToBuy } from "./hooks/useScrollToBuy";
import { InformationSection } from "./components/InformationsSection/InformationSection";
import Header from "./components/Header/Header";
import { HighlightSection } from "./components/HightLightSession/HightLightSession";
import DailyRitualSection from "./components/DailyRitualSection";
import ScienceFormulaSection from "./components/ScienceFormulaSection";
import ComparisonTableSection from "./components/ComparisonTableSection";
import TestimonialsSection from "./components/TestimonialsSection";
import TryUsRiskFreeSection from "./components/TryUsRiskFreeSection";
import HydrationBenefitsSection from "./components/HydrationBenefitsSection";
import Footer from "./components/Footer/Footer";
import FaqSection from "./components/FaqSection";
import ReviewsSection from "./components/ReviewsSection";
import ReviewsShowcaseSection from "./components/ReviewsShowcaseSection";
import { NewBuyBox } from "./components/NewBuyBox/NewBuyBox";

function App() {
  const { isModalOpen, closeModal } = useExitIntent({
    enabled: true,
    delay: 500,
  });

  const { scrollToBuy } = useScrollToBuy();

  const handleClaimGifts = () => {
    scrollToBuy();
    closeModal();
  };

  return (
    <>
      <Header />
      <InformationSection />
      <div className="max-w-[760px] mx-auto px-4 md:px-0">
        <HighlightSection />
      </div>
      <NewBuyBox />
      <HydrationBenefitsSection />
      <ScienceFormulaSection />
      <DailyRitualSection />
      <ComparisonTableSection />
      <TestimonialsSection />
      <FaqSection />
      <ReviewsShowcaseSection />
      <ReviewsSection />
      <TryUsRiskFreeSection />
      <Footer />
      <ExitIntentModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onClaim={handleClaimGifts}
      />
    </>
  );
}

export default App;
