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
      gap: 12,
      rewind: true,
      pagination: false,
      isNavigation: true,
      focus: 0,
      arrows: false,
      autoWidth: true,
      perMove: 1,
      trimSpace: false,
      breakpoints: {
        640: {
          gap: 8,
        },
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
    <div className="flex w-full flex-col gap-6 h-full p-4">
      <div className="relative w-full h-full aspect-square overflow-hidden bg-[#f6f4ef] p-0 shadow-[0_20px_45px_rgba(0,0,0,0.08)]">
        <div
          ref={mainRef}
          className="splide h-full w-full"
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
                    className="h-full w-full object-contain"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="overflow-hidden">
        <div ref={thumbsRef} className="splide" aria-label="Product thumbnails">
          <div className="splide__track">
            <ul className="splide__list">
              {validImages.map((image) => (
                <li
                  key={`thumb-${image.id}`}
                  className="splide__slide flex-shrink-0 !border-0 !outline-0 !shadow-none"
                  style={{ border: "none", outline: "none", boxShadow: "none" }}
                >
                  <div className="border-2 border-gray-200 bg-white h-20 w-20 sm:h-[88px] sm:w-[88px] overflow-hidden rounded-md">
                    <img
                      src={image.src}
                      alt=""
                      className="h-full w-full object-contain p-1"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
