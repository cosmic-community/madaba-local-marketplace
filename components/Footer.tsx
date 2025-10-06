import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-secondary-800 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4">سوق مادبا</h3>
            <p className="text-secondary-200 leading-relaxed">
              منصة إلكترونية تربط نساء مادبا المبدعات بالمشترين في الأردن والعالم. نعرض منتجات حرفية وغذائية وديكورية مصنوعة بحب واحترافية.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-secondary-200 hover:text-white transition-colors">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link href="/#products" className="text-secondary-200 hover:text-white transition-colors">
                  المنتجات
                </Link>
              </li>
              <li>
                <Link href="/#about" className="text-secondary-200 hover:text-white transition-colors">
                  عن المنصة
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold mb-4">تواصل معنا</h3>
            <p className="text-secondary-200 mb-2">مادبا، الأردن</p>
            <p className="text-secondary-200">دعم المنتجات المحلية والحرفية</p>
          </div>
        </div>

        <div className="border-t border-secondary-700 mt-8 pt-8 text-center text-secondary-300">
          <p>&copy; {new Date().getFullYear()} سوق مادبا. جميع الحقوق محفوظة.</p>
          <p className="mt-2 text-sm">
            Built with{' '}
            <a href="https://www.cosmicjs.com" target="_blank" rel="noopener noreferrer" className="text-white hover:underline">
              Cosmic
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}