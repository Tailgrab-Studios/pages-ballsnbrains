import { useEffect, useRef, useState } from 'react';

interface VideoSource {
  src: string;
  type: string;
}

interface OptimizedVideoProps {
  sources: VideoSource[];
  poster?: string;
  className?: string;
  width?: string | number;
  height?: string | number;
  rootMargin?: string;
  threshold?: number;
}

export const OptimizedVideo = ({
  sources,
  poster,
  className = '',
  width = '100%',
  height = 'auto',
  rootMargin = '200px', // Preload a bit earlier than viewport
  threshold = 0.1,
}: OptimizedVideoProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    // Check if IntersectionObserver is supported
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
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
    } else {
      // Fallback for browsers without IntersectionObserver
      setShouldLoad(true);
    }
  }, [rootMargin, threshold]);

  const handleLoadedData = () => {
    setIsLoaded(true);
  };

  return (
    <div className={`relative overflow-hidden ${className}`} style={{ width, height }}>
      {!isLoaded && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
          <span className="sr-only">Loading video...</span>
        </div>
      )}
      <video
        ref={videoRef}
        poster={poster}
        className={`w-full h-full object-cover ${isLoaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500`}
        muted
        loop
        playsInline
        autoPlay
        width={width}
        height={height}
        onLoadedData={handleLoadedData}
        aria-label="Video content"
      >
        {shouldLoad && sources.map((source, index) => (
          <source key={index} src={source.src} type={source.type} />
        ))}
        <p>
          Your browser does not support the video tag.
          {shouldLoad && sources.length > 0 && (
            <a href={sources[0].src} download>
              Download the video
            </a>
          )}
          .
        </p>
      </video>
    </div>
  );
};
