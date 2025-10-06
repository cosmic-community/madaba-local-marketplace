import Link from 'next/link';
import { Vendor } from '@/types';

interface VendorCardProps {
  vendor: Vendor;
  showProducts?: boolean;
}

export default function VendorCard({ vendor, showProducts = true }: VendorCardProps) {
  return (
    <div className="bg-gray-50 rounded-lg p-4">
      <div className="flex items-start gap-4">
        {/* Vendor Image */}
        {vendor.metadata.profile_image && (
          <img
            src={`${vendor.metadata.profile_image.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
            alt={vendor.metadata.vendor_name || vendor.title}
            width="80"
            height="80"
            className="w-16 h-16 rounded-full object-cover"
          />
        )}

        <div className="flex-1">
          {/* Vendor Name */}
          <h4 className="font-bold text-lg text-primary-800 mb-1">
            {vendor.metadata.vendor_name || vendor.title}
          </h4>

          {/* Location */}
          {vendor.metadata.location && (
            <p className="text-sm text-gray-600 mb-2 flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              {vendor.metadata.location}
            </p>
          )}

          {/* Bio */}
          {vendor.metadata.bio && (
            <p className="text-sm text-gray-700 mb-3 line-clamp-2">
              {vendor.metadata.bio}
            </p>
          )}

          {/* Contact Button */}
          {vendor.metadata.phone_number && (
            <a
              href={`tel:${vendor.metadata.phone_number}`}
              className="inline-flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              اتصل الآن
            </a>
          )}

          {/* View Products Link */}
          {showProducts && (
            <Link
              href={`/vendors/${vendor.slug}`}
              className="inline-block mt-2 text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              عرض جميع المنتجات ←
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}