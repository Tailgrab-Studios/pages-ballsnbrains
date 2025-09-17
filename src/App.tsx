import Header from "./components/Header/Header";
import TopHeadline from "./components/Header/TopHeadline";
import Advertorial from "./components/Advertorial/Advertorial";
import ProblemSection from "./components/ProblemSection";
import FounderSection from "./components/FounderSection/FounderSection";
import BrazilianBodySection from "./components/BrazilianBodySection";
import BrazilianBeachBodySection from "./components/BrazilianBeachBodySection";
import BrazilianStorySection from "./components/BrazilianStorySection";
import BenefitBoxSection from "./components/BenefitBoxSection";
import SuperfoodsSection from "./components/SuperfoodsSection/SuperfoodsSection";
import { VideoSection, FacilityVideoSection } from "./components/VideoSection";
import Faq from "./components/Faq/Faq";
import Footer from "./components/Footer/Footer";
import StickyBuyBar from "./components/StickyBuyBar/StickyBuyBar";
import ExitIntentModal from "./components/ExitIntentModal/ExitIntentModal";
import { useExitIntent } from "./hooks/useExitIntent";
import ClinicalStudySection from "./components/ClinicalStudySection/ClinicalStudySection";
import { GLP1Timeline } from "./components/Timeline/glp1-timeline";
import ReviewsSection from "./components/ReviewsSection";
import ProductComparison from "./components/ProductComparison";
import SoldOutAlert from "./components/SoldOutAlert";
import BuyBoxesSection from "./components/BuyBoxesSection";
import ReviewsShowcase from "./components/ReviewsShowcase";
function App() {
  const { isModalOpen, closeModal } = useExitIntent({
    enabled: true,
    delay: 500,
  });

  const handleClaimGifts = () => {
    const pricingSection = document.getElementById("pricing-section");
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    closeModal();
  };

  return (
    <>
      <TopHeadline />
      <div className="max-w-7xl mx-auto px-4">
        <Header />
        <Advertorial />
      </div>
      <FounderSection />
      <BrazilianBodySection />
      <BrazilianStorySection />
      <BenefitBoxSection />
      <ProblemSection />
      <SuperfoodsSection />
      <FacilityVideoSection />
      <GLP1Timeline />
      <ClinicalStudySection />
      <ReviewsShowcase />
      <VideoSection />
      <ProductComparison />
      <SoldOutAlert />
      <BrazilianBeachBodySection />
      <BuyBoxesSection />
      <ReviewsSection />
      <Faq />
      <Footer />
      <StickyBuyBar
        productName="Bom Dia GLP-1"
        price="$54"
        originalPrice="$76"
        discount="15% off for life"
      />
      <ExitIntentModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onClaim={handleClaimGifts}
      />
    </>
  );
}

export default App;
