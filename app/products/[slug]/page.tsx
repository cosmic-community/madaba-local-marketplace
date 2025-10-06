// app/products/[slug]/page.tsx
import { getProductBySlug, getAllProducts } from '@/lib/cosmic';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import ProductImages from '@/components/ProductImages';
import VendorCard from '@/components/VendorCard';

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  return {
    title: `${product.metadata.product_name || product.title} - Madaba Marketplace`,
    description: product.metadata.description,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const category = product.metadata.category;
  const vendor = product.metadata.vendor;
  const price = product.metadata.price;
  const inStock = product.metadata.in_stock;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm mb-6">
        <Link href="/" className="text-primary-600 hover:text-primary-700">
          الرئيسية
        </Link>
        {category && (
          <>
            <span className="mx-2 text-gray-400">/</span>
            <Link href={`/categories/${category.slug}`} className="text-primary-600 hover:text-primary-700">
              {category.metadata.category_name || category.title}
            </Link>
          </>
        )}
        <span className="mx-2 text-gray-400">/</span>
        <span className="text-gray-600">{product.metadata.product_name || product.title}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        {/* Product Images */}
        <div>
          <ProductImages images={product.metadata.product_images} productName={product.metadata.product_name || product.title} />
        </div>

        {/* Product Details */}
        <div>
          <h1 className="text-3xl font-bold mb-4 text-primary-800">
            {product.metadata.product_name || product.title}
          </h1>

          {/* Category Badge */}
          {category && (
            <Link href={`/categories/${category.slug}`}>
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-secondary-100 text-secondary-700 rounded-full text-sm mb-4 hover:bg-secondary-200 transition-colors">
                <span>{category.metadata.category_icon}</span>
                <span>{category.metadata.category_name || category.title}</span>
              </span>
            </Link>
          )}

          {/* Price */}
          {price && (
            <div className="text-3xl font-bold text-primary-600 mb-4">
              {price} دينار
              <span className="text-sm font-normal text-gray-600 mr-2">JOD</span>
            </div>
          )}

          {/* Stock Status */}
          <div className="mb-6">
            {inStock ? (
              <span className="inline-flex items-center gap-2 text-green-600">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                متوفر في المخزون
              </span>
            ) : (
              <span className="inline-flex items-center gap-2 text-red-600">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                غير متوفر حالياً
              </span>
            )}
          </div>

          {/* Description */}
          {product.metadata.description && (
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-3 text-primary-700">الوصف</h3>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {product.metadata.description}
              </p>
            </div>
          )}

          {/* Vendor Information */}
          {vendor && (
            <div className="border-t pt-6">
              <h3 className="text-xl font-semibold mb-4 text-primary-700">البائع</h3>
              <VendorCard vendor={vendor} showProducts={false} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}