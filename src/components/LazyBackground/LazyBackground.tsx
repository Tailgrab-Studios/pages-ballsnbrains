import React, { forwardRef, useEffect, useRef, useState } from "react";

interface LazyBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  src: string;
  placeholder?: string;
  rootMargin?: string;
  threshold?: number;
  backgroundSize?: string;
  backgroundPosition?: string;
  backgroundRepeat?: string;
}

const LazyBackground = forwardRef<HTMLDivElement, LazyBackgroundProps>(
  (
    {
      src,
      placeholder,
      rootMargin = "50px",
      threshold = 0.1,
      backgroundSize = "cover",
      backgroundPosition = "center",
      backgroundRepeat = "no-repeat",
      className,
      style,
      ...divProps
    },
    ref
  ) => {
    const divRef = useRef<HTMLDivElement>(null);
    const [shouldLoad, setShouldLoad] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
      const element = divRef.current;
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !shouldLoad) {
              setShouldLoad(true);
              observer.unobserve(entry.target);
            }
          });
        },
        {
          rootMargin,
          threshold,
        }
      );

      observer.observe(element);

      return () => {
        if (element) {
          observer.unobserve(element);
        }
      };
    }, [rootMargin, threshold, shouldLoad]);

    useEffect(() => {
      if (!shouldLoad) return;

      const img = new Image();
      img.src = src;
      img.onload = () => {
        setIsLoaded(true);
      };
    }, [shouldLoad, src]);

    const combinedRef = (element: HTMLDivElement | null) => {
      if (divRef.current !== element) {
        divRef.current = element;
      }
      if (typeof ref === "function") {
        ref(element);
      } else if (ref) {
        ref.current = element;
      }
    };

    const backgroundImage = isLoaded
      ? `url(${src})`
      : placeholder
      ? `url(${placeholder})`
      : "none";

    return (
      <div
        ref={combinedRef}
        className={className}
        style={{
          backgroundImage,
          backgroundSize,
          backgroundPosition,
          backgroundRepeat,
          ...style,
        }}
        {...divProps}
      />
    );
  }
);

LazyBackground.displayName = "LazyBackground";

export default LazyBackground;
