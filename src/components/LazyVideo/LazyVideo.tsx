import React, { forwardRef } from 'react';
import { useLazyVideo } from '../../hooks/useLazyVideo';

interface LazyVideoProps extends React.VideoHTMLAttributes<HTMLVideoElement> {
  src: string;
  fallbackText?: string;
  rootMargin?: string;
  threshold?: number;
  preloadStrategy?: 'none' | 'metadata' | 'auto';
}

const LazyVideo = forwardRef<HTMLVideoElement, LazyVideoProps>(
  (
    {
      src,
      fallbackText = 'Your browser does not support the video tag.',
      rootMargin = '50px',
      threshold = 0.1,
      preloadStrategy = 'none',
      className,
      children,
      ...videoProps
    },
    ref
  ) => {
    const { videoRef, isLoaded, shouldLoad } = useLazyVideo(src, {
      rootMargin,
      threshold,
      preload: preloadStrategy,
    });

    // Combine refs
    const combinedRef = (element: HTMLVideoElement | null) => {
      if (videoRef.current !== element) {
        (videoRef as React.MutableRefObject<HTMLVideoElement | null>).current = element;
      }
      if (typeof ref === 'function') {
        ref(element);
      } else if (ref) {
        ref.current = element;
      }
    };

    return (
      <video
        ref={combinedRef}
        className={`${className} ${!isLoaded ? 'opacity-75' : 'opacity-100'} transition-opacity duration-300`}
        preload={preloadStrategy}
        {...videoProps}
      >
        {shouldLoad && <source src={src} type="video/webm" />}
        {children}
        {fallbackText}
      </video>
    );
  }
);

LazyVideo.displayName = 'LazyVideo';

export default LazyVideo;