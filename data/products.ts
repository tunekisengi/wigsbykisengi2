export interface Product {
  id: string;
  name: string;
  price: number;
  collection: string;
  image: string;
  description: string;
  colors: string[];
  lengths: string[];
  inStock: boolean;
  rating: number;
  reviews: number;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Silk Lace 360 Wave HD Wig',
    price: 299.99,
    collection: 'Lace Collection',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&q=80',
    description: 'Experience luxury with our signature HD lace wig. Undetectable hairline with premium human hair.',
    colors: ['Black', 'Brown', 'Blonde', 'Burgundy'],
    lengths: ['12"', '14"', '16"', '18"', '20"'],
    inStock: true,
    rating: 4.8,
    reviews: 142,
  },
  {
    id: '2',
    name: 'Glueless Straight Bob Wig',
    price: 199.99,
    collection: 'Glueless',
    image: 'https://images.unsplash.com/photo-1605141371892-6a51221e3ef9?w=500&q=80',
    description: 'Effortless, glueless installation with premium lace material. Perfect everyday wig.',
    colors: ['Black', 'Brown', 'Dark Brown'],
    lengths: ['10"', '12"', '14"'],
    inStock: true,
    rating: 4.7,
    reviews: 98,
  },
  {
    id: '3',
    name: 'Curly Textured Pixie Cut',
    price: 249.99,
    collection: 'Lace Collection',
    image: 'https://images.unsplash.com/photo-1605141371877-4a39d3c39eb1?w=500&q=80',
    description: 'Short and sassy curly wig for bold fashion statements. Enhanced with HD lace.',
    colors: ['Black', 'Copper Red', 'Blonde'],
    lengths: ['8"', '10"'],
    inStock: true,
    rating: 4.9,
    reviews: 167,
  },
  {
    id: '4',
    name: 'Deep Wave 13x4 Frontal Wig',
    price: 349.99,
    collection: 'Premium',
    image: 'https://images.unsplash.com/photo-1599643478420-a428e79ce4bb?w=500&q=80',
    description: 'Luxurious deep wave with extended frontal coverage. Maximum volume and movement.',
    colors: ['Black', 'Brown'],
    lengths: ['14"', '16"', '18"', '20"', '22"'],
    inStock: true,
    rating: 4.9,
    reviews: 234,
  },
  {
    id: '5',
    name: 'Body Wave 360 Full Lace Wig',
    price: 279.99,
    collection: 'Lace Collection',
    image: 'https://images.unsplash.com/photo-1605141371858-f3c4e3a11b4d?w=500&q=80',
    description: 'Stunning body wave with 360-degree lace coverage. Undetectable from every angle.',
    colors: ['Black', 'Chestnut Brown', 'Burgundy'],
    lengths: ['12"', '14"', '16"', '18"'],
    inStock: true,
    rating: 4.8,
    reviews: 189,
  },
  {
    id: '6',
    name: 'Kinky Curly Lace Closure Wig',
    price: 269.99,
    collection: 'Lace Collection',
    image: 'https://images.unsplash.com/photo-1605141371798-1908ef1c8f60?w=500&q=80',
    description: 'Textured kinky curly with premium lace closure. Natural texture and movement.',
    colors: ['Black', 'Dark Brown'],
    lengths: ['10"', '12"', '14"'],
    inStock: true,
    rating: 4.7,
    reviews: 156,
  },
  {
    id: '7',
    name: 'Straight 13x6 Transparent Lace Wig',
    price: 299.99,
    collection: 'Premium',
    image: 'https://images.unsplash.com/photo-1605141371778-9f1eeef7a937?w=500&q=80',
    description: 'Sleek straight wig with invisible transparent lace. Ultimate minimal look.',
    colors: ['Black', 'Brown', 'Blonde'],
    lengths: ['14"', '16"', '18"', '20"'],
    inStock: true,
    rating: 4.8,
    reviews: 203,
  },
  {
    id: '8',
    name: 'Loose Wave Glueless Quick Wig',
    price: 189.99,
    collection: 'Glueless',
    image: 'https://images.unsplash.com/photo-1605141371817-c8c6f5e0e0c0?w=500&q=80',
    description: 'Quick installation glueless wig with beautiful loose wave pattern.',
    colors: ['Black', 'Brown', 'Light Brown'],
    lengths: ['12"', '14"', '16"'],
    inStock: true,
    rating: 4.6,
    reviews: 124,
  },
];
