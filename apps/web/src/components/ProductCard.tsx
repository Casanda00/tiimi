'use client';

import Link from 'next/link';
import { Card } from './ui/card';

interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  images: string[];
  condition: string;
  listingType: string;
  user: {
    username: string;
    avatar?: string;
  };
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/marketplace/${product.id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
        <div className="aspect-square relative bg-gray-100">
          {product.images[0] ? (
            <img
              src={product.images[0]}
              alt={product.title}
              className="object-cover w-full h-full"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">
              No image
            </div>
          )}
          <div className="absolute top-2 right-2">
            <span className="bg-white px-2 py-1 rounded text-xs font-medium">
              {product.listingType}
            </span>
          </div>
        </div>
        
        <div className="p-4">
          <h3 className="font-semibold text-lg line-clamp-1 mb-1">
            {product.title}
          </h3>
          
          <p className="text-sm text-gray-600 line-clamp-2 mb-2">
            {product.description}
          </p>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg font-bold text-blue-600">
                {product.listingType === 'FREE' ? 'Free' : `€${product.price.toFixed(2)}`}
              </p>
              <p className="text-xs text-gray-500">{product.condition}</p>
            </div>
            
            <div className="flex items-center gap-2">
              {product.user.avatar && (
                <img
                  src={product.user.avatar}
                  alt={product.user.username}
                  className="w-6 h-6 rounded-full"
                />
              )}
              <span className="text-xs text-gray-600">
                @{product.user.username}
              </span>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
