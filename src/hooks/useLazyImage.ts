import { useEffect, useRef, useState } from 'react';

interface UseLazyImageOptions {
  rootMargin?: string;
  threshold?: number;
  placeholder?: string;
}

export const useLazyImage = (
  imageSrc: string,
  options: UseLazyImageOptions = {}
) => {
  const { rootMargin = '50px', threshold = 0.1, placeholder } = options;
  const imageRef = useRef<HTMLImageElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(placeholder || '');

  useEffect(() => {
    const imageElement = imageRef.current;
    if (!imageElement) return;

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

    observer.observe(imageElement);

    return () => {
      if (imageElement) {
        observer.unobserve(imageElement);
      }
    };
  }, [rootMargin, threshold, shouldLoad]);

  useEffect(() => {
    if (!shouldLoad) return;

    const img = new Image();
    
    const handleLoad = () => {
      setCurrentSrc(imageSrc);
      setIsLoaded(true);
    };

    const handleError = () => {
      console.warn(`Failed to load image: ${imageSrc}`);
    };

    img.addEventListener('load', handleLoad);
    img.addEventListener('error', handleError);
    
    img.src = imageSrc;

    return () => {
      img.removeEventListener('load', handleLoad);
      img.removeEventListener('error', handleError);
    };
  }, [shouldLoad, imageSrc]);

  return {
    imageRef,
    isLoaded,
    shouldLoad,
    src: currentSrc,
  };
};