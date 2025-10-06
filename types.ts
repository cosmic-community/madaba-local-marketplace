// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Product interface
export interface Product extends CosmicObject {
  type: 'products';
  metadata: {
    product_name?: string;
    description?: string;
    price?: number;
    product_images?: Array<{
      url: string;
      imgix_url: string;
    }>;
    category?: Category;
    vendor?: Vendor;
    in_stock?: boolean;
    featured_product?: boolean;
  };
}

// Category interface
export interface Category extends CosmicObject {
  type: 'categories';
  metadata: {
    category_name?: string;
    description?: string;
    category_icon?: string;
  };
}

// Vendor interface
export interface Vendor extends CosmicObject {
  type: 'vendors';
  metadata: {
    vendor_name?: string;
    bio?: string;
    profile_image?: {
      url: string;
      imgix_url: string;
    };
    phone_number?: string;
    location?: string;
    active_status?: boolean;
  };
}

// API response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit?: number;
  skip?: number;
}

// Type guards
export function isProduct(obj: CosmicObject): obj is Product {
  return obj.type === 'products';
}

export function isCategory(obj: CosmicObject): obj is Category {
  return obj.type === 'categories';
}

export function isVendor(obj: CosmicObject): obj is Vendor {
  return obj.type === 'vendors';
}