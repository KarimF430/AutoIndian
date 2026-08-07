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
      <div className="aspect-square flex flex-col items-center justify-center p-3 bg-white border border-brand-border rounded-lg transition-all duration-200 cursor-pointer hover:border-brand-red hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)]">
        {!imgError ? (
          <img
            src={brand.logo}
            alt={brand.name}
            className="max-w-[65%] max-h-[50%] object-contain opacity-60 group-hover:opacity-100 transition-opacity duration-200"
            onError={() => setImgError(true)}
          />
        ) : (
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center mb-1.5 transition-transform duration-200 group-hover:scale-105"
            style={{ backgroundColor: color }}
          >
            <span className="text-white font-display text-lg tracking-wide">{initials}</span>
          </div>
        )}
        <span className="font-body font-bold text-[10px] uppercase tracking-wider text-brand-gray group-hover:text-brand-black transition-colors duration-200 mt-1.5 text-center leading-tight">
          {brand.name}
        </span>
      </div>
    </Link>
  );
}
