'use client';

import { useState } from 'react';

interface ProductImagesProps {
  images?: Array<{
    url: string;
    imgix_url: string;
  }>;
  productName: string;
}

export default function ProductImages({ images, productName }: ProductImagesProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="aspect-square bg-gray-100 rounded-xl flex items-center justify-center">
        <span className="text-gray-400 text-6xl">🖼️</span>
      </div>
    );
  }

  return (
    <div>
      {/* Main Image */}
      <div className="aspect-square rounded-xl overflow-hidden bg-gray-100 mb-4">
        <img
          src={`${images[currentIndex].imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
          alt={`${productName} - ${currentIndex + 1}`}
          width="600"
          height="600"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Thumbnail Gallery */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                currentIndex === index
                  ? 'border-primary-600 opacity-100'
                  : 'border-gray-200 opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={`${image.imgix_url}?w=300&h=300&fit=crop&auto=format,compress`}
                alt={`${productName} thumbnail ${index + 1}`}
                width="150"
                height="150"
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}