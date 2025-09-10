import Header from "./components/Header/Header";
import TopHeadline from "./components/Header/TopHeadline";
import Advertorial from "./components/Advertorial/Advertorial";
import FaqSchema from "./components/Faq/FaqSchema";
import Footer from "./components/Footer/Footer";
import StickyBuyBar from "./components/StickyBuyBar/StickyBuyBar";
import ExitIntentModal from "./components/ExitIntentModal/ExitIntentModal";
import { useExitIntent } from "./hooks/useExitIntent";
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
      <FaqSchema />
      <TopHeadline />
      <div className="max-w-7xl mx-auto px-4">
        <Header />
        <Advertorial />
      </div>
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
