// app/vendors/[slug]/page.tsx
import { getVendorBySlug, getProductsByVendor, getAllVendors } from '@/lib/cosmic';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import ProductGrid from '@/components/ProductGrid';

export async function generateStaticParams() {
  const vendors = await getAllVendors();
  return vendors.map((vendor) => ({
    slug: vendor.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const vendor = await getVendorBySlug(slug);

  if (!vendor) {
    return {
      title: 'Vendor Not Found',
    };
  }

  return {
    title: `${vendor.metadata.vendor_name || vendor.title} - Madaba Marketplace`,
    description: vendor.metadata.bio,
  };
}

export default async function VendorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const vendor = await getVendorBySlug(slug);

  if (!vendor) {
    notFound();
  }

  const products = await getProductsByVendor(vendor.id);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm mb-6">
        <Link href="/" className="text-primary-600 hover:text-primary-700">
          الرئيسية
        </Link>
        <span className="mx-2 text-gray-400">/</span>
        <span className="text-gray-600">{vendor.metadata.vendor_name || vendor.title}</span>
      </nav>

      {/* Vendor Profile */}
      <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* Profile Image */}
          {vendor.metadata.profile_image && (
            <img
              src={`${vendor.metadata.profile_image.imgix_url}?w=300&h=300&fit=crop&auto=format,compress`}
              alt={vendor.metadata.vendor_name || vendor.title}
              width="150"
              height="150"
              className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover shadow-md"
            />
          )}

          {/* Vendor Info */}
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2 text-primary-800">
              {vendor.metadata.vendor_name || vendor.title}
            </h1>

            {vendor.metadata.location && (
              <div className="flex items-center gap-2 text-gray-600 mb-4">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{vendor.metadata.location}</span>
              </div>
            )}

            {vendor.metadata.bio && (
              <p className="text-gray-700 leading-relaxed mb-6">
                {vendor.metadata.bio}
              </p>
            )}

            {/* Contact Button */}
            {vendor.metadata.phone_number && (
              <a
                href={`tel:${vendor.metadata.phone_number}`}
                className="inline-flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors shadow-md"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                اتصل الآن
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Vendor Products */}
      <div>
        <h2 className="text-2xl font-bold mb-6 text-primary-800">
          منتجات البائع
          <span className="text-base font-normal text-gray-600 mr-2">({products.length} منتج)</span>
        </h2>

        {products.length > 0 ? (
          <ProductGrid products={products} />
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-600 text-lg">لا توجد منتجات لهذا البائع حالياً</p>
          </div>
        )}
      </div>
    </div>
  );
}