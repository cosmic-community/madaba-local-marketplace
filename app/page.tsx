import { getAllProducts, getFeaturedProducts, getAllCategories } from '@/lib/cosmic';
import ProductGrid from '@/components/ProductGrid';
import CategoryFilter from '@/components/CategoryFilter';
import Hero from '@/components/Hero';

export const revalidate = 60; // Revalidate every 60 seconds

export default async function HomePage() {
  const [featuredProducts, allProducts, categories] = await Promise.all([
    getFeaturedProducts(),
    getAllProducts(),
    getAllCategories(),
  ]);

  return (
    <div>
      <Hero />
      
      {/* Featured Products Section */}
      {featuredProducts.length > 0 && (
        <section className="py-12 px-4 bg-accent-light/30">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8 text-primary-800">
              منتجات مميزة
              <span className="block text-lg font-normal text-gray-600 mt-2">Featured Products</span>
            </h2>
            <ProductGrid products={featuredProducts} />
          </div>
        </section>
      )}

      {/* All Products Section */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
            <h2 className="text-3xl font-bold text-primary-800">
              جميع المنتجات
              <span className="block text-lg font-normal text-gray-600 mt-1">All Products</span>
            </h2>
            <CategoryFilter categories={categories} />
          </div>
          <ProductGrid products={allProducts} />
        </div>
      </section>
    </div>
  );
}