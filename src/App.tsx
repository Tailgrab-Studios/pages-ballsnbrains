// import { InformationSection } from "./components/InformationsSection/InformationSection";
// import Header from "./components/Header/Header";
// import { HighlightSection } from "./components/HightLightSession/HightLightSession";
import DailyRitualSection from "./components/DailyRitualSection";
import ScienceFormulaSection from "./components/ScienceFormulaSection";
import HydrationBenefitsSection from "./components/HydrationBenefitsSection";
import Footer from "./components/Footer/Footer";
import FaqSection from "./components/FaqSection";
import ReviewsShowcaseSection from "./components/ReviewsShowcaseSection";
import TheChoiceSection from "./components/TheChoiceSection";
import LimitedInventoryAlert from "./components/LimitedInventoryAlert";
import YourMoveSection from "./components/YourMoveSection";
import { ProductCart } from "./components/ProductCart";

function App() {
  /* const { isModalOpen, closeModal } = useExitIntent({
    enabled: true,
    delay: 500,
  }); */

  /* const { scrollToBuy } = useScrollToBuy(); */

  /* const handleClaimGifts = () => {
    scrollToBuy();
    closeModal();
  }; */

  return (
    <>
      {/* <Header /> */}
      {/* <InformationSection /> */}
      {/* <div className="max-w-[1100px] mx-auto px-4 md:px-0">
        <HighlightSection />
      </div> */}
      <ProductCart />
      <HydrationBenefitsSection />
      <ScienceFormulaSection />
      <ReviewsShowcaseSection />
      <DailyRitualSection />
      <FaqSection />
      <TheChoiceSection />
      <LimitedInventoryAlert />
      <ProductCart />
      <YourMoveSection />
      <Footer />
    </>
  );
}

export default App;
