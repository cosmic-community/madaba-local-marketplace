// app/categories/[slug]/page.tsx
import { getCategoryBySlug, getProductsByCategory, getAllCategories } from '@/lib/cosmic';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import ProductGrid from '@/components/ProductGrid';

export async function generateStaticParams() {
  const categories = await getAllCategories();
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    return {
      title: 'Category Not Found',
    };
  }

  return {
    title: `${category.metadata.category_name || category.title} - Madaba Marketplace`,
    description: category.metadata.description,
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const products = await getProductsByCategory(category.id);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm mb-6">
        <Link href="/" className="text-primary-600 hover:text-primary-700">
          الرئيسية
        </Link>
        <span className="mx-2 text-gray-400">/</span>
        <span className="text-gray-600">{category.metadata.category_name || category.title}</span>
      </nav>

      {/* Category Header */}
      <div className="text-center mb-12">
        {category.metadata.category_icon && (
          <div className="text-6xl mb-4">{category.metadata.category_icon}</div>
        )}
        <h1 className="text-4xl font-bold mb-4 text-primary-800">
          {category.metadata.category_name || category.title}
        </h1>
        {category.metadata.description && (
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {category.metadata.description}
          </p>
        )}
      </div>

      {/* Products */}
      {products.length > 0 ? (
        <>
          <div className="mb-6 text-gray-600">
            <span className="font-semibold">{products.length}</span> منتج
          </div>
          <ProductGrid products={products} />
        </>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">لا توجد منتجات في هذه الفئة حالياً</p>
          <Link href="/" className="inline-block mt-4 text-primary-600 hover:text-primary-700">
            العودة للرئيسية
          </Link>
        </div>
      )}
    </div>
  );
}