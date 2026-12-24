import { useEffect, useState } from 'react';
import type { BrandEntry } from '../data/brands';

interface BrandLogoMarkProps {
  brand: Pick<BrandEntry, 'name' | 'logoUrl'>;
  size?: 'card' | 'hero';
}

export function BrandLogoMark({ brand, size = 'card' }: BrandLogoMarkProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setFailed(false);
  }, [brand.logoUrl]);

  const isHero = size === 'hero';
  const showImage = Boolean(brand.logoUrl) && !failed;

  if (showImage) {
    return (
      <div
        className={`relative flex items-center justify-center w-full ${
          isHero ? 'h-16 sm:h-20 max-w-[260px]' : 'h-12 px-2'
        }`}
      >
        {!loaded && (
          <div
            aria-hidden="true"
            className={`rounded-xl bg-[#ECE8E1] animate-pulse ${
              isHero ? 'w-36 h-10' : 'w-24 h-7'
            }`}
          />
        )}
        <img
          src={brand.logoUrl}
          alt={`Logotipo oficial de ${brand.name}`}
          loading={isHero ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`max-w-full object-contain transition-[opacity,transform] duration-300 ${
            isHero
              ? 'max-h-14 sm:max-h-16'
              : 'max-h-9 sm:max-h-10 group-hover:scale-[1.045]'
          } ${loaded ? 'opacity-100' : 'opacity-0 absolute'}`}
        />
      </div>
    );
  }

  // Honest typographic fallback when no verifiable official logo file is stored
  return (
    <span
      className={`text-center font-semibold uppercase text-[#151E38] tracking-[0.14em] leading-snug transition-colors duration-200 group-hover:text-[#8D6F3F] ${
        isHero
          ? 'text-lg sm:text-xl px-2'
          : 'text-[13px] sm:text-sm line-clamp-2 px-2'
      }`}
    >
      {brand.name}
    </span>
  );
}
