import { useState } from 'react';

interface SchoolImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
}

export function SchoolImage({
  src,
  alt,
  className = '',
  fallbackIcon = 'school',
}: SchoolImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-surface-container text-on-surface-variant p-4 text-center ${className}`}
      >
        <span
          className="material-symbols-outlined text-headline-md text-primary"
          aria-hidden="true"
        >
          {fallbackIcon}
        </span>
        <span className="font-label text-label-sm max-w-[200px] leading-snug">
          {alt}
        </span>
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
