export const AdvertorialBanner = () => {
  return (
    <header className="bg-[#1a2e3d] text-white">
      <div className="max-w-[1400px] mx-auto px-4 md:px-12 flex items-center justify-between py-3">
        <div className="text-base md:text-lg font-bold tracking-tight">
          The Testosterone Magazine
          <sup className="text-[10px] align-super">™</sup>
        </div>
        <div className="text-[10px] md:text-xs tracking-widest text-gray-400 uppercase font-light">
          Advertorial
        </div>
      </div>
    </header>
  );
};
