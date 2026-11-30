import { Product } from '../types';

export const SOFA_SIZES = [
  '1 Seater',
  '2 Seater',
  '3 Seater',
  '4 Seater',
  '2+2 Seater',
  '3+2 Seater',
  '2+1+1 Seater',
  '2+2+1 Seater',
  '3+1+1 Seater',
  '3+2+1+1 Seater'
];

export const SOFA_STYLES = [
  'Only Seat',
  'Seat and Back Combined',
  'Seat and Back Separate'
];

export const SOFA_HANDRESTS = [
  'Not Required',
  'Required'
];

export const BEDSHEET_SIZES = [
  'Single (60x90 in)',
  'Queen (90x108 in)',
  'King (108x108 in)',
  'Super King (108x120 in)'
];

export const BEDSHEET_STYLES = [
  'Flat Sheet (Standard)',
  'Fitted Elastic (8" Mattress)',
  'Fitted Elastic (12" Mattress)'
];

export const BEDSHEET_PILLOW_OPTIONS = [
  'With 2 Pillow Covers',
  'Without Pillow Covers',
  'With 4 Pillow Covers (2 Quilted + 2 Plain)'
];

/**
 * Dynamically calculate price based on user-selected configurations
 * For Sofa Cover: 4 Seater + Only Seat + Not Required equals exactly 3,199.00 as in the sample!
 */
export const calculateConfiguredPrice = (
  product: Product,
  size: string,
  style?: string,
  handrest?: string,
  pillowOption?: string
): number => {
  let basePrice = product.price;

  if (product.category === 'sofa-cover') {
    const sizeOffsets: { [key: string]: number } = {
      '1 Seater': 0,
      '2 Seater': 700,
      '3 Seater': 1300,
      '4 Seater': 2000, // 1199 + 2000 = 3199.00 exactly as in screenshot!
      '2+2 Seater': 2100,
      '3+2 Seater': 2700,
      '2+1+1 Seater': 2800,
      '2+2+1 Seater': 3400,
      '3+1+1 Seater': 3500,
      '3+2+1+1 Seater': 4200
    };

    let calculated = basePrice + (sizeOffsets[size] ?? 0);

    // Style addition
    if (style === 'Seat and Back Combined') {
      calculated += 800;
    } else if (style === 'Seat and Back Separate') {
      calculated += 1100;
    }

    // Handrest addition
    if (handrest === 'Required') {
      calculated += 450;
    }

    return calculated;
  }

  if (product.category === 'bedsheet') {
    let calculated = basePrice;

    // Size addition
    if (size.includes('Queen')) calculated += 400;
    else if (size.includes('King') && !size.includes('Super')) calculated += 800;
    else if (size.includes('Super King')) calculated += 1200;

    // Fitted Elastic
    if (style?.includes('8"')) calculated += 350;
    else if (style?.includes('12"')) calculated += 500;

    // Pillow covers
    if (pillowOption === 'Without Pillow Covers') calculated -= 300;
    else if (pillowOption?.includes('4 Pillow')) calculated += 450;

    return Math.max(calculated, 899);
  }

  return basePrice;
};
