import Link from 'next/link';
import { Product } from '@/types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const image = product.metadata.product_images?.[0];
  const category = product.metadata.category;
  const vendor = product.metadata.vendor;
  const price = product.metadata.price;
  const inStock = product.metadata.in_stock;

  return (
    <Link href={`/products/${product.slug}`}>
      <article className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden group">
        {/* Product Image */}
        {image && (
          <div className="aspect-square overflow-hidden bg-gray-100">
            <img
              src={`${image.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
              alt={product.metadata.product_name || product.title}
              width="300"
              height="300"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}

        <div className="p-4">
          {/* Category Badge */}
          {category && (
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-secondary-100 text-secondary-700 rounded-full text-xs mb-2">
              <span>{category.metadata.category_icon}</span>
              <span>{category.metadata.category_name || category.title}</span>
            </span>
          )}

          {/* Product Name */}
          <h3 className="font-bold text-lg mb-2 text-primary-800 line-clamp-2 group-hover:text-primary-600 transition-colors">
            {product.metadata.product_name || product.title}
          </h3>

          {/* Vendor */}
          {vendor && (
            <p className="text-sm text-gray-600 mb-2">
              بواسطة: {vendor.metadata.vendor_name || vendor.title}
            </p>
          )}

          {/* Price and Stock */}
          <div className="flex justify-between items-center mt-4">
            {price && (
              <span className="text-xl font-bold text-primary-600">
                {price} <span className="text-sm">د.أ</span>
              </span>
            )}
            {inStock ? (
              <span className="text-xs text-green-600 font-medium">متوفر</span>
            ) : (
              <span className="text-xs text-red-600 font-medium">غير متوفر</span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}