import { useEffect, useMemo, useRef } from "react";
import Splide from "@splidejs/splide";
import "@splidejs/splide/dist/css/splide.min.css";

export type ProductGalleryImage = {
  id: string;
  src: string;
  alt: string;
};

type ProductGalleryProps = {
  images: ProductGalleryImage[];
};

export const ProductGallery = ({ images }: ProductGalleryProps) => {
  const mainRef = useRef<HTMLDivElement | null>(null);
  const thumbsRef = useRef<HTMLDivElement | null>(null);

  const validImages = useMemo(() => images.filter(Boolean), [images]);

  useEffect(() => {
    if (!mainRef.current || !thumbsRef.current || !validImages.length) return;

    const main = new Splide(mainRef.current, {
      type: "fade",
      rewind: true,
      perPage: 1,
      pagination: false,
      arrows: true,
      speed: 500,
      classes: {
        arrows: "splide__arrows hidden sm:block",
      },
    });

    const thumbs = new Splide(thumbsRef.current, {
      fixedWidth: 88,
      fixedHeight: 88,
      gap: 12,
      rewind: true,
      pagination: false,
      isNavigation: true,
      focus: "center",
      arrows: false,
      breakpoints: {
        640: { fixedWidth: 72, fixedHeight: 72, gap: 10 },
      },
    });

    main.sync(thumbs);
    thumbs.mount();
    main.mount();
    return () => {
      try {
        main.destroy();
        thumbs.destroy();
      } catch {
        // noop
      }
    };
  }, [validImages]);

  if (!validImages.length) return null;

  return (
    <div className="flex w-full flex-col gap-6">
      <div className="relative overflow-hidden rounded-[32px] bg-[#f6f4ef] p-0 shadow-[0_20px_45px_rgba(0,0,0,0.08)]">
        <div
          ref={mainRef}
          className="splide h-[360px] sm:h-[420px]"
          aria-label="Product media gallery"
        >
          <div className="splide__track h-full">
            <ul className="splide__list h-full">
              {validImages.map((image) => (
                <li
                  key={image.id}
                  className="splide__slide flex h-full items-center justify-center"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="h-full w-full object-cover"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div ref={thumbsRef} className="splide" aria-label="Product thumbnails">
        <div className="splide__track">
          <ul className="splide__list">
            {validImages.map((image) => (
              <li key={`thumb-${image.id}`} className="splide__slide">
                <div className="h-20 w-20 overflow-hidden rounded-xl border bg-white sm:h-[88px] sm:w-[88px]">
                  <img
                    src={image.src}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
