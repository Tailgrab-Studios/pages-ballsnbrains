"use client";

const BADGES = [
  {
    src: "https://c.animaapp.com/mlgoj96l5DcjEk/assets/51.png",
    alt: "Hugterra",
    width: "w-[178px]",
  },
  {
    src: "https://c.animaapp.com/mlgoj96l5DcjEk/assets/48.png",
    alt: "Hugterra",
    width: "w-[238px]",
  },
  {
    src: "https://c.animaapp.com/mlgoj96l5DcjEk/assets/49.png",
    alt: "Hugterra",
    width: "w-[188px]",
  },
];

export const TrustBadges = () => {
  return (
    <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-100% / 2));
          }
        }
        .carousel-container {
          animation: scroll 30s linear infinite;
        }
      `}</style>
      <section className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <div className="relative text-[15px] box-border caret-transparent gap-x-[60px] flex h-[117px] leading-[27px] gap-y-[60px] overflow-hidden md:text-base md:leading-[28.8px]">
          <div className="absolute text-neutral-900 text-lg font-semibold items-center bg-[radial-gradient(circle,rgb(247,252,253)_10%,rgba(247,252,253,0))] box-border caret-transparent flex flex-col h-full justify-center leading-5 max-w-full text-center translate-x-[-50.0%] translate-y-[-50.0%] w-full z-[9] left-2/4 top-2/4 md:text-[22px] md:leading-6">
            <p className="text-lg box-border caret-transparent leading-5 md:text-[22px] md:leading-6">
              121,847+{" "}
              <br className="text-lg box-border caret-transparent leading-5 md:text-[22px] md:leading-6" />
              Optimized Men
            </p>
          </div>
          <ul className="carousel-container text-2xl box-border caret-transparent gap-x-[60px] flex shrink-0 justify-around leading-9 gap-y-[60px] my-4">
            {[...BADGES, ...BADGES].map((badge, index) => (
              <li
                key={index}
                className="items-center box-border caret-transparent flex shrink-0 uppercase px-3 py-0.5"
              >
                <img
                  src={badge.src}
                  alt={badge.alt}
                  className={`aspect-[auto_178_/_48] box-border caret-transparent h-6 ${badge.width} mr-3`}
                />
                <span className="text-neutral-900 box-border caret-transparent block"></span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};
