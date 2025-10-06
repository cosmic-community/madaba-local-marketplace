'use client';

import Link from 'next/link';
import { Category } from '@/types';

interface CategoryFilterProps {
  categories: Category[];
}

export default function CategoryFilter({ categories }: CategoryFilterProps) {
  if (!categories || categories.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Link href="/">
        <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors">
          الكل
        </span>
      </Link>
      {categories.map((category) => (
        <Link key={category.id} href={`/categories/${category.slug}`}>
          <span className="inline-flex items-center gap-1 px-4 py-2 bg-secondary-100 text-secondary-700 rounded-full text-sm hover:bg-secondary-200 transition-colors">
            <span>{category.metadata.category_icon}</span>
            <span>{category.metadata.category_name || category.title}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}