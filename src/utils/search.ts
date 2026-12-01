import { CategoryType, Product } from '../types';

const CATEGORY_KEYWORDS: Record<CategoryType, string> = {
  all: '',
  'sofa-cover': 'sofa cover slipcover seater couch',
  bedsheet: 'bedsheet sheet kantha dohar quilt',
  cushion: 'cushion cover pillow pompom chikankari mirror',
  'table-cover': 'table cover runner dining napkin',
  'fridge-cover': 'fridge cover refrigerator microwave oven appliance mat'
};

/**
 * Matches a product against a free-text search query across all relevant fields.
 */
export const matchesProductSearch = (product: Product, query: string): boolean => {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return true;

  const terms = trimmed.split(/\s+/).filter(Boolean);
  const searchableText = [
    product.name,
    product.hindiName || '',
    product.category,
    CATEGORY_KEYWORDS[product.category] || '',
    product.craftTechnique,
    product.fabric,
    product.description,
    product.artisanName,
    product.artisanLocation,
    product.colors.join(' '),
    product.sizes.join(' ')
  ]
    .join(' ')
    .toLowerCase();

  return terms.every((term) => searchableText.includes(term));
};
