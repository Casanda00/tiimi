// User Types
export interface UserProfile {
  id: string;
  email: string;
  username: string;
  firstName?: string;
  lastName?: string;
  role: 'STUDENT' | 'TEACHER' | 'BUSINESS' | 'ORGANIZATION';
  bio?: string;
  avatarUrl?: string;
  isVerified: boolean;
  rating: number;
  totalReviews: number;
  city?: string;
  createdAt: string;
}

// Product Types
export interface Product {
  id: string;
  title: string;
  description?: string;
  category: string;
  subCategory?: string;
  transactionType: 'SELL' | 'BORROW' | 'FREE';
  price?: number;
  borrowDurationDays?: number;
  condition?: 'NEW' | 'LIKE_NEW' | 'GOOD' | 'FAIR' | 'POOR';
  brand?: string;
  location?: string;