import { useScrollToBuy } from "../../hooks/useScrollToBuy";

interface ExitIntentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClaim: () => void;
}

const ExitIntentModal = ({
  isOpen,
  onClose,
  onClaim,
}: ExitIntentModalProps) => {
  const { scrollToBuy } = useScrollToBuy();

  if (!isOpen) return null;

  const handleClaim = () => {
    try {
      onClaim();
    } finally {
      onClose();
    }
    
    scrollToBuy();
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      <div
        className="absolute inset-0 bg-transparent backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-gradient-to-br from-[#EF9F29] to-[#FF9902] rounded-2xl p-8 max-w-md mx-4 text-center shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white hover:text-gray-300 text-2xl font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#EF9F29]"
          aria-label="Fechar modal"
        >
          ×
        </button>

        <div className="text-white">
          <h2 className="text-4xl font-bold mb-2">UNLOCK</h2>
          <h3 className="text-2xl font-bold mb-6">30% OFF + 4 FREE GIFTS</h3>

          <div className="text-4xl mb-6 animate-pulse">🎁</div>

          <button
            onClick={handleClaim}
            className="hover:cursor-pointer w-full bg-white hover:bg-[#FDCF8E] text-[#2C2C2C] font-bold py-4 px-6 rounded-full text-lg transition-all duration-200 transform hover:scale-105 shadow-lg mb-4 focus:outline-none focus:ring-2 focus:ring-[#639d3d] focus:ring-offset-2"
          >
            CLAIM GIFTS →
          </button>

          <button
            onClick={onClose}
            className="text-white underline hover:text-gray-300 transition-colors text-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#EF9F29] rounded"
          >
            No thanks. Close popup.
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExitIntentModal;
