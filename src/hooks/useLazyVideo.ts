import { useEffect, useRef, useState } from 'react';

interface UseLazyVideoOptions {
  rootMargin?: string;
  threshold?: number;
  preload?: 'none' | 'metadata' | 'auto';
}

export const useLazyVideo = (
  videoSrc: string,
  options: UseLazyVideoOptions = {}
) => {
  const { rootMargin = '50px', threshold = 0.1, preload = 'none' } = options;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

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

    observer.observe(videoElement);

    return () => {
      if (videoElement) {
        observer.unobserve(videoElement);
      }
    };
  }, [rootMargin, threshold, shouldLoad]);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement || !shouldLoad) return;

    const handleLoadedData = () => {
      setIsLoaded(true);
    };

    videoElement.addEventListener('loadeddata', handleLoadedData);

    // Set the video source when it should load
    if (shouldLoad && !videoElement.src) {
      videoElement.src = videoSrc;
      videoElement.preload = preload;
    }

    return () => {
      videoElement.removeEventListener('loadeddata', handleLoadedData);
    };
  }, [shouldLoad, videoSrc, preload]);

  return {
    videoRef,
    isLoaded,
    shouldLoad,
  };
};