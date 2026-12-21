import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackIndex?: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function EditorialImage({
  src,
  alt,
  fallbackTitle,
  fallbackIndex,
  className = '',
  imgClassName = 'object-cover',
  loading = 'eager',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        data-cursor-image="true"
        className={`relative flex flex-col justify-between bg-[#ECECE8] p-6 text-[#111111] ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex items-center justify-between font-mono text-[11px] tracking-wider text-[#555553]">
          <span>{fallbackIndex ?? 'ARCHIVO'}</span>
          <span>BUENOS AIRES</span>
        </div>
        <div className="my-auto py-8">
          <p className="font-display text-3xl font-semibold uppercase tracking-tight">
            {fallbackTitle}
          </p>
        </div>
        <div className="h-px w-full bg-[#111111]/15" />
      </div>
    );
  }

  return (
    <div
      data-cursor-image="true"
      className={`relative overflow-hidden bg-[#F0F0ED] ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
      />
    </div>
  );
}
