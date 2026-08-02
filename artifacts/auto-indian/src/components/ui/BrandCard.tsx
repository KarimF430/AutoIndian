import React, { useState } from 'react';
import { Link } from 'wouter';
import { Brand } from '@/data/brands';

interface BrandCardProps {
  brand: Brand;
}

const brandColors: Record<string, string> = {
  'maruti-suzuki': '#005AA7',
  'hyundai': '#002C5F',
  'tata': '#00205B',
  'mahindra': '#C8102E',
  'honda': '#CC0000',
  'toyota': '#EB0A1E',
  'royal-enfield': '#1C1C1C',
  'ktm': '#FF6600',
  'bmw': '#0066B1',
  'bajaj': '#003087',
};

export function BrandCard({ brand }: BrandCardProps) {
  const [imgError, setImgError] = useState(false);
  const color = brandColors[brand.slug] || '#C8102E';
  const initials = brand.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();

  return (
    <Link href={`/brands/${brand.slug}`} className="block group">
      <div className="card aspect-square flex flex-col items-center justify-center p-4 bg-white hover:bg-[#F8F8F8] transition-all duration-200 cursor-pointer">
        {!imgError ? (
          <img
            src={brand.logo}
            alt={brand.name}
            className="max-w-[65%] max-h-[50%] object-contain opacity-70 group-hover:opacity-100 transition-opacity"
            onError={() => setImgError(true)}
          />
        ) : (
          <div
            className="w-14 h-14 rounded-xl flex items-center justify-center mb-2 transition-transform group-hover:scale-110"
            style={{ backgroundColor: color }}
          >
            <span className="text-white font-display text-2xl tracking-wide">{initials}</span>
          </div>
        )}
        <span className="font-body font-bold text-[11px] uppercase tracking-wider text-brand-gray group-hover:text-brand-black transition-colors mt-2 text-center leading-tight">
          {brand.name}
        </span>
      </div>
    </Link>
  );
}
