import type { FC } from "react";
import { useEffect } from "react";
import { BsClock } from "react-icons/bs";
import bannerMobile from "../../../assets/images/bg-hero-mobile.webp";
import bannerDesktop from "../../../assets/images/bg-hero-desktop.webp";
import { LazyImage } from "../../LazyImage";

const Banner: FC = () => {
  useEffect(() => {
    // Preload LCP images
    const preloadMobile = document.createElement("link");
    preloadMobile.rel = "preload";
    preloadMobile.as = "image";
    preloadMobile.href = bannerMobile;
    document.head.appendChild(preloadMobile);

    const preloadDesktop = document.createElement("link");
    preloadDesktop.rel = "preload";
    preloadDesktop.as = "image";
    preloadDesktop.href = bannerDesktop;
    document.head.appendChild(preloadDesktop);

    return () => {
      document.head.removeChild(preloadMobile);
      document.head.removeChild(preloadDesktop);
    };
  }, []);

  return (
    <>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 p-2">
        <span className="text-gray-700">Women</span>
        <span className="text-gray-500 mx-1">›</span>
        <span className="text-primary font-medium">Hormonal Health</span>
      </div>

      {/* Banner com conteúdo sobreposto */}
      <div className="relative text-white overflow-hidden rounded-lg">
        {/* Imagens de fundo responsivas */}
        <div className="w-full h-auto rounded-lg">
          <LazyImage
            src={bannerMobile}
            alt="Banner"
            title="Banner"
            loading="eager"
            priority="high"
            aria-label="Banner"
            className="w-full object-cover md:hidden object-bottom"
            style={{ maxHeight: "300px", height: "300px" }}
            width={1001}
            height={942}
            decoding="async"
          />
          <LazyImage
            src={bannerDesktop}
            alt="Banner"
            title="Banner"
            loading="eager"
            priority="high"
            aria-label="Banner"
            className="hidden md:block w-full object-cover"
            style={{ maxHeight: "420px" }}
            width={1211}
            height={402}
            decoding="async"
          />
        </div>

        {/* Conteúdo sobreposto */}
        <div className="absolute inset-0 flex flex-col justify-end">
          <div className="container mx-auto max-w-screen-xl pb-6 px-2 md:px-6 lg:px-8">
            {/* Tags e tempo de leitura */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="py-1 px-3 text-xs md:text-sm rounded-md border border-white/50 bg-white/15">
                Wellness
              </span>
              <span className="py-1 px-3 text-xs md:text-sm rounded-md border border-white/50 bg-white/15">
                Health
              </span>
              <span className="flex items-center gap-1.5 text-sm">
                <BsClock size={14} />
                <span>5 min read</span>
              </span>
            </div>

            {/* Título */}
            <h1 className="text-[22px] leading-[22px] sm:text-[32px] sm:leading-[32px] md:leading-none md:text-4xl font-bold max-w-[820px] p-2 sm:p-0">
              "Why I Used to Think About Food 24/7
              <span className="text-primary">
                {" "}
                And How I Finally Stopped Craving It"
              </span>
            </h1>
          </div>
        </div>
      </div>
    </>
  );
};

export default Banner;
