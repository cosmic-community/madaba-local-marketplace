export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary-50 via-accent-light to-secondary-50 py-20 px-4">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-primary-800">
          سوق مادبا للمنتجات المحلية
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 mb-4">
          Madaba Local Marketplace
        </p>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
          اكتشف منتجات حرفية وغذائية فريدة مصنوعة بحب من نساء مادبا المبدعات. كل منتج يحكي قصة من التراث والإبداع الأردني.
        </p>
        
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#products"
            className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg"
          >
            تصفح المنتجات
          </a>
          <a
            href="#about"
            className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors shadow-lg border-2 border-primary-200"
          >
            عن المنصة
          </a>
        </div>
      </div>
    </section>
  );
}