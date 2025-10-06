import { createBucketClient } from '@cosmicjs/sdk';
import { Product, Category, Vendor } from '@/types';

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
});

// Helper function for error handling
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

// Fetch all products with nested data
export async function getAllProducts(): Promise<Product[]> {
  try {
    const response = await cosmic.objects
      .find({
        type: 'products',
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);

    return response.objects as Product[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch products');
  }
}

// Fetch featured products
export async function getFeaturedProducts(): Promise<Product[]> {
  try {
    const response = await cosmic.objects
      .find({
        type: 'products',
        'metadata.featured_product': true,
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);

    return response.objects as Product[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch featured products');
  }
}

// Fetch products by category
export async function getProductsByCategory(categoryId: string): Promise<Product[]> {
  try {
    const response = await cosmic.objects
      .find({
        type: 'products',
        'metadata.category': categoryId,
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);

    return response.objects as Product[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch products by category');
  }
}

// Fetch single product by slug
export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const response = await cosmic.objects
      .findOne({
        type: 'products',
        slug,
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);

    return response.object as Product;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch product');
  }
}

// Fetch all categories
export async function getAllCategories(): Promise<Category[]> {
  try {
    const response = await cosmic.objects
      .find({
        type: 'categories',
      })
      .props(['id', 'title', 'slug', 'metadata']);

    return response.objects as Category[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch categories');
  }
}

// Fetch single category by slug
export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  try {
    const response = await cosmic.objects
      .findOne({
        type: 'categories',
        slug,
      })
      .props(['id', 'title', 'slug', 'metadata']);

    return response.object as Category;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch category');
  }
}

// Fetch all vendors
export async function getAllVendors(): Promise<Vendor[]> {
  try {
    const response = await cosmic.objects
      .find({
        type: 'vendors',
      })
      .props(['id', 'title', 'slug', 'metadata']);

    return response.objects as Vendor[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch vendors');
  }
}

// Fetch single vendor by slug
export async function getVendorBySlug(slug: string): Promise<Vendor | null> {
  try {
    const response = await cosmic.objects
      .findOne({
        type: 'vendors',
        slug,
      })
      .props(['id', 'title', 'slug', 'metadata']);

    return response.object as Vendor;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch vendor');
  }
}

// Fetch products by vendor
export async function getProductsByVendor(vendorId: string): Promise<Product[]> {
  try {
    const response = await cosmic.objects
      .find({
        type: 'products',
        'metadata.vendor': vendorId,
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);

    return response.objects as Product[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch products by vendor');
  }
}