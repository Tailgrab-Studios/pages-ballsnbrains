import React, { forwardRef } from 'react';
import { useLazyImage } from '../../hooks/useLazyImage';

interface LazyImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  placeholder?: string;
  rootMargin?: string;
  threshold?: number;
  fallbackSrc?: string;
  priority?: 'high' | 'low' | 'auto';
  eager?: boolean;
  width?: number;
  height?: number;
}

const LazyImage = forwardRef<HTMLImageElement, LazyImageProps>(
  (
    {
      src,
      alt,
      placeholder,
      rootMargin = '50px',
      threshold = 0.1,
      fallbackSrc,
      priority = 'auto',
      eager = false,
      width,
      height,
      className,
      onError,
      ...imgProps
    },
    ref
  ) => {
    const { imageRef, isLoaded, shouldLoad, src: currentSrc } = useLazyImage(src, {
      rootMargin,
      threshold,
      placeholder,
    });

    // Combine refs
    const combinedRef = (element: HTMLImageElement | null) => {
      if (imageRef.current !== element) {
        (imageRef as React.MutableRefObject<HTMLImageElement | null>).current = element;
      }
      if (typeof ref === 'function') {
        ref(element);
      } else if (ref) {
        ref.current = element;
      }
    };

    const handleError = (event: React.SyntheticEvent<HTMLImageElement, Event>) => {
      if (fallbackSrc && event.currentTarget.src !== fallbackSrc) {
        event.currentTarget.src = fallbackSrc;
      }
      onError?.(event);
    };

    return (
      <img
        ref={combinedRef}
        src={currentSrc || placeholder}
        alt={alt}
        className={`${className} ${
          !isLoaded && shouldLoad ? 'opacity-75' : 'opacity-100'
        } transition-opacity duration-300`}
        onError={handleError}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority}
        width={width}
        height={height}
        {...imgProps}
      />
    );
  }
);

LazyImage.displayName = 'LazyImage';

export default LazyImage;