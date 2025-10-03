import ProblemSection from "./components/ProblemSection";
import ExitIntentModal from "./components/ExitIntentModal/ExitIntentModal";
import { useExitIntent } from "./hooks/useExitIntent";
import { useScrollToBuy } from "./hooks/useScrollToBuy";
import SoldOutAlert from "./components/SoldOutAlert";
import ReviewsShowcase from "./components/ReviewsShowcase";
import { Suspense, lazy } from "react";
import { NewBuyBox } from "./components/NewBuyBox/NewBuyBox";
import { InformationSection } from "./components/InformationsSection/InformationSection";
import Header from "./components/Header/Header";
import { HighlightSection } from "./components/HightLightSession/HightLightSession";

// Lazy load components below the fold
const FounderSection = lazy(
  () => import("./components/FounderSection/FounderSection")
);
const BrazilianBodySection = lazy(
  () => import("./components/BrazilianBodySection")
);
const BrazilianBeachBodySection = lazy(
  () => import("./components/BrazilianBeachBodySection")
);
const BrazilianStorySection = lazy(
  () => import("./components/BrazilianStorySection")
);
const BenefitBoxSection = lazy(() => import("./components/BenefitBoxSection"));
const SuperfoodsSection = lazy(
  () => import("./components/SuperfoodsSection/SuperfoodsSection")
);
const VideoSection = lazy(() =>
  import("./components/VideoSection").then((module) => ({
    default: module.VideoSection,
  }))
);
const FacilityVideoSection = lazy(() =>
  import("./components/VideoSection").then((module) => ({
    default: module.FacilityVideoSection,
  }))
);
const Faq = lazy(() => import("./components/Faq/Faq"));
const Footer = lazy(() => import("./components/Footer/Footer"));
const ClinicalStudySection = lazy(
  () => import("./components/ClinicalStudySection/ClinicalStudySection")
);
const GLP1Timeline = lazy(() =>
  import("./components/Timeline/glp1-timeline").then((module) => ({
    default: module.GLP1Timeline,
  }))
);
const ReviewsSection = lazy(() => import("./components/ReviewsSection"));
const ProductComparison = lazy(() => import("./components/ProductComparison"));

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
      <Suspense fallback={<div>Loading...</div>}>
        <FounderSection />
        <BrazilianBodySection />
        <BrazilianStorySection />
        <BenefitBoxSection />
      </Suspense>
      <ProblemSection />
      <Suspense fallback={<div>Loading...</div>}>
        <SuperfoodsSection />
        <FacilityVideoSection />
        <GLP1Timeline />
        <ClinicalStudySection />
        <ReviewsShowcase />
        <VideoSection />
        <ProductComparison />
        <SoldOutAlert />
        <BrazilianBeachBodySection />
        <NewBuyBox />
        <ReviewsSection />
        <Faq />
        <Footer />
      </Suspense>
      <ExitIntentModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onClaim={handleClaimGifts}
      />
    </>
  );
}

export default App;
