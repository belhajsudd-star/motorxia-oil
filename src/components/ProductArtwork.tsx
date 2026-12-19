import React from 'react';
import { Product } from '../data/motorxiaData';

interface ProductArtworkProps {
  product: Product;
  size?: number;
  fullFrame?: boolean;
}

export const ProductArtwork: React.FC<ProductArtworkProps> = ({
  product,
  size = 160,
  fullFrame = false,
}) => {
  const goldAccent = '#E09F1F';
  const stripeRed = product.accentHex === '#E31E24' ? '#E31E24' : '#FF6B00';

  const greasePhotoMap: Record<string, string> = {
    graisse: '/assets/motorxia/catalogue-mp3.png',
    'graisse-ep3': '/assets/motorxia/catalogue-ep3.png',
    'graisse-ep2': '/assets/motorxia/catalogue-ep2.png',
  };

  if (product.packagingStyle === 'pail' && greasePhotoMap[product.id]) {
    if (fullFrame) {
      return (
        <div className="relative w-full h-full bg-white flex items-center justify-center p-2 overflow-hidden">
          <img
            src={greasePhotoMap[product.id]}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain select-none"
          />
        </div>
      );
    }
    return (
      <div
        style={{ width: size * 1.45, maxWidth: '100%', height: size }}
        className="relative rounded-xl overflow-hidden bg-white border border-zinc-200/80 shadow-xs flex items-center justify-center p-2"
      >
        <img
          src={greasePhotoMap[product.id]}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain select-none"
        />
      </div>
    );
  }

  if (product.packagingStyle === 'pail') {
    return (
      <div
        className={
          fullFrame
            ? 'w-full h-full bg-[#EFEFF2] flex items-center justify-center p-4'
            : 'inline-flex items-center justify-center'
        }
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 180 180"
          aria-label={product.name}
          className="select-none"
        >
          <ellipse cx="90" cy="44" rx="52" ry="13" fill={goldAccent} />
          <rect
            x="38"
            y="44"
            width="104"
            height="98"
            rx="8"
            fill="#6F7379"
            stroke="#52555A"
            strokeWidth="2"
          />
          <ellipse cx="90" cy="142" rx="52" ry="11" fill="#4B4E53" />
          <path
            d="M36 56 Q90 88 144 56"
            fill="none"
            stroke="#D4D4D8"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <rect
            x="46"
            y="70"
            width="88"
            height="50"
            rx="5"
            fill="#18191C"
            stroke={goldAccent}
            strokeWidth="1.5"
          />
          <rect x="46" y="76" width="88" height="6" fill={stripeRed} />
          <text
            x="90"
            y="99"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fontSize="15"
          >
            MOTORXIA
          </text>
          <text
            x="90"
            y="114"
            textAnchor="middle"
            fill="#FFC400"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="700"
            fontSize="11"
          >
            {product.viscosity}
          </text>
        </svg>
      </div>
    );
  }

  const cutoutMap: Record<string, string> = {
    sae40: '/assets/motorxia/catalogue-hd40.png',
    hd50: '/assets/motorxia/catalogue-hd50.png',
    '15w40': '/assets/motorxia/catalogue-15w40.png',
    '10w40': '/assets/motorxia/catalogue-10w40.png',
    '5w30': '/assets/motorxia/catalogue-5w30.png',
    '20w50': '/assets/motorxia/catalogue-20w50.png',
    atf: '/assets/motorxia/catalogue-atf.png',
    '10w40-200l': '/assets/motorxia/catalogue-10w40-200l.png',
    'hydraulics-iso-vg': '/assets/motorxia/catalogue-hydraulics.png',
  };

  const cutoutSrc = cutoutMap[product.id];
  const imageSrc =
    cutoutSrc ||
    (product.id === '10w50'
      ? '/assets/motorxia/bottle-10w50.jpg'
      : '/assets/motorxia/bottle-5w40.jpg');

  const isExactPhotoLabel =
    Boolean(cutoutSrc) || product.id === '5w40-prime' || product.id === '10w50';

  if (fullFrame) {
    return (
      <div
        className={`relative w-full h-full bg-[#ECEEEF] overflow-hidden ${
          cutoutSrc ? 'flex items-center justify-center p-3' : ''
        }`}
      >
        <img
          src={imageSrc}
          alt={product.name}
          referrerPolicy="no-referrer"
          className={
            cutoutSrc
              ? 'w-full h-full object-contain select-none drop-shadow-[0_12px_18px_rgba(15,23,42,0.18)]'
              : 'w-full h-full object-cover object-center select-none'
          }
        />
        {!isExactPhotoLabel && (
          <span className="absolute top-3 start-3 bg-[#0F172A]/90 text-white font-mono-num text-[11px] font-bold px-2.5 py-1 rounded">
            {product.viscosity}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      style={{ width: size * 1.45, maxWidth: '100%', height: size }}
      className={`relative rounded-xl overflow-hidden bg-[#ECEEEF] border border-zinc-200/80 shadow-xs ${
        cutoutSrc ? 'flex items-center justify-center p-2.5' : ''
      }`}
    >
      <img
        src={imageSrc}
        alt={product.name}
        referrerPolicy="no-referrer"
        className={
          cutoutSrc
            ? 'w-full h-full object-contain select-none drop-shadow-[0_10px_14px_rgba(15,23,42,0.16)]'
            : 'w-full h-full object-cover object-center select-none'
        }
      />
      {!isExactPhotoLabel && (
        <span className="absolute top-2 start-2 bg-[#0F172A]/90 text-white font-mono-num text-[10px] font-bold px-2 py-0.5 rounded">
          {product.viscosity}
        </span>
      )}
    </div>
  );
};

export const BarcodeGraphic: React.FC<{ code: string }> = ({ code }) => {
  const widths = [3, 1.5, 4, 2, 1.5, 5, 2, 3, 1.5, 4, 2, 2.5, 4.5, 1.5, 3, 2, 5, 1.5, 3.5, 2, 4, 3];
  let x = 8;

  return (
    <div className="inline-flex flex-col items-center bg-white border border-zinc-200 rounded-lg px-4 py-2.5">
      <svg viewBox="0 0 180 38" width="180" height="38" aria-hidden="true">
        {widths.map((w, idx) => {
          const currentX = x;
          x += w + (idx % 2 === 0 ? 3 : 4);
          return <rect key={idx} x={currentX} y="2" width={w} height="34" fill="#0A0A0A" />;
        })}
      </svg>
      <span className="font-mono-num text-xs tracking-[0.18em] text-zinc-900 mt-1 font-semibold">
        {code}
      </span>
    </div>
  );
};
