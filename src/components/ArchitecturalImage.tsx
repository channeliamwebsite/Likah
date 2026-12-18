import React, { useState } from 'react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  aspectClass?: string;
}

export const ArchitecturalImage: React.FC<ArchitecturalImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  aspectClass = '',
}) => {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`relative overflow-hidden bg-[#E8E3DA] flex flex-col items-center justify-center p-8 text-center ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-10 h-px bg-[#A58B6B] mb-4" />
        <p className="font-serif text-lg text-[#252522]/80 max-w-xs">{alt}</p>
        <p className="text-[11px] tracking-[0.18em] uppercase text-[#A99B89] mt-2">
          LIKAH Archive
        </p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E8E3DA] ${aspectClass} ${className}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#E8E3DA] transition-opacity duration-500"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover transition-opacity duration-700 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </div>
  );
};
