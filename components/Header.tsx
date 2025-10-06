import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="text-3xl">🏺</div>
            <div>
              <h1 className="text-xl font-bold text-primary-700">سوق مادبا</h1>
              <p className="text-xs text-gray-600">Madaba Marketplace</p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-gray-700 hover:text-primary-600 transition-colors">
              الرئيسية
            </Link>
            <Link href="/#products" className="text-gray-700 hover:text-primary-600 transition-colors">
              المنتجات
            </Link>
            <Link href="/#about" className="text-gray-700 hover:text-primary-600 transition-colors">
              عن المنصة
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 text-gray-700">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}