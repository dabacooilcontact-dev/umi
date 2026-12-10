import { useState } from 'react';
import { Droplets } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  aspectClassName = 'aspect-[4/3]',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`${aspectClassName} w-full bg-gradient-to-br from-[#F2EFE7] via-[#EAE4D3] to-[#DFD5BA] flex flex-col items-center justify-center p-6 text-center`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-full bg-[#1B3B2B]/10 flex items-center justify-center mb-3 text-[#1B3B2B]">
          <Droplets className="w-6 h-6" aria-hidden="true" />
        </div>
        <p className="font-serif text-base font-semibold text-[#17201B]">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <div className={`${aspectClassName} w-full overflow-hidden bg-transparent`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
}
