import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#EDE6DC] text-[#5C5349] p-6 text-center select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          className="w-8 h-8 mb-2 text-[#8C7355]"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 26V12C4 7.58172 7.58172 4 12 4H20C24.4183 4 28 7.58172 28 12V26"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M2 26H30" stroke="currentColor" strokeWidth="1.5" />
          <path d="M11 26V15C11 12.2386 13.2386 10 16 10C18.7614 10 21 12.2386 21 15V26" stroke="currentColor" strokeWidth="1.25" />
        </svg>
        {fallbackTitle && (
          <span className="font-display text-sm font-medium text-[#2A2622]">
            {fallbackTitle}
          </span>
        )}
        <span className="text-xs text-[#6E655B] mt-0.5">Archinter Studio Archive</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
