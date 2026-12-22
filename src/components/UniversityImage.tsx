import { useState } from 'react';
import { UNIVERSITY_CONFIG } from '../config/university';

interface UniversityImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

/**
 * Resilient image component that always displays a refined architectural fallback
 * if a remote photograph fails to load, ensuring zero broken image frames.
 */
export function UniversityImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  priority = false,
}: UniversityImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-[#132440] text-[#FAF7F2] px-6 py-8 text-center ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, #C59E47 0%, transparent 55%), radial-gradient(circle at 80% 80%, #2B487A 0%, transparent 55%)',
          }}
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 48 48"
          className="relative z-10 mb-3 h-9 w-9 text-[#D2AE5A]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M6 18L24 8l18 10" />
          <path d="M10 18v18M19 18v18M29 18v18M38 18v18" />
          <path d="M6 36h36M4 40h40" />
        </svg>
        <p className="relative z-10 font-serif text-base font-medium tracking-wide text-[#FAF7F2]">
          {fallbackTitle || UNIVERSITY_CONFIG.name}
        </p>
        <p className="relative z-10 mt-1 text-xs text-[#C7D2E3]">
          Campus photograph unavailable offline
        </p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#182B4B] ${className}`}>
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#182B4B]"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
