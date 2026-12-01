export interface Review {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  productName: string;
  reviewTitle: string;
  comment: string;
  verifiedBuyer: boolean;
  userImage?: string;
}

export const TESTIMONIALS: Review[] = [
  {
    id: 'rev-01',
    author: 'Ananya Deshmukh',
    city: 'Bandra, Mumbai',
    rating: 5,
    date: '2 days ago',
    productName: 'Dhani Raw Mango Pompom Cushion Cover',
    reviewTitle: 'Instant dopamine in my living room!',
    comment: 'The pompoms are huge, fluffy and so well stitched! It gives complete Embroide X Cushion vibrant dopamine vibes. My guests literally touch them every time they sit on the sofa. Ordered 2 more sets on WhatsApp within 10 minutes!',
    verifiedBuyer: true,
    userImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'rev-02',
    author: 'Priyanka Sen',
    city: 'Salt Lake, Kolkata',
    rating: 5,
    date: '1 week ago',
    productName: 'Gulabi Bahaar Kantha King Bedsheet',
    reviewTitle: 'Authentic Bengal Kantha stitch – pure love',
    comment: 'Having grown up in Bengal, I know genuine Kantha when I touch it. This mulmul bedsheet is unimaginably soft. It breathes so well and feels like sleeping in cloud-cotton. Thank you to the Shantiniketan artisan sisters!',
    verifiedBuyer: true,
    userImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'rev-03',
    author: 'Meera & Rohan Verma',
    city: 'Indiranagar, Bengaluru',
    rating: 5,
    date: '2 weeks ago',
    productName: 'Rasoi Rani 6-Pocket Embroidered Fridge Top Cover',
    reviewTitle: 'Best kitchen purchase of 2026',
    comment: 'The side pockets are a lifesaver for small kitchen clutter (notepad, milk tokens, scissors, menu cards). The embroidery is vibrant and it doesn’t slip at all. Paid easily via Razorpay UPI and received it in 4 days.',
    verifiedBuyer: true,
    userImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'rev-04',
    author: 'Dr. Shalini Kulkarni',
    city: 'Pune',
    rating: 5,
    date: '3 weeks ago',
    productName: 'Dastarkhwan Heritage 6-Seater Table Cover',
    reviewTitle: 'Royal dining feel with rustic handcrafted charm',
    comment: 'The fabric is heavy duck cotton so plates and bowls don’t slide around. The botanical embroidery with corner tassels looks like an heirloom piece passed down through generations. Stunning!',
    verifiedBuyer: true,
    userImage: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop'
  }
];
