'use client';

import { useState } from 'react';
import { useProducts } from '@/hooks/useProducts';
import { ProductCard } from '@/components/ProductCard';
import CreateProductForm from '@/components/CreateProductForm';
import { Button } from '@/components/ui/button';

export default function MarketplacePage() {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [filter, setFilter] = useState<'ALL' | 'SELL' | 'RENT' | 'BORROW'>('ALL');
  const { products, isLoading } = useProducts();

  const filteredProducts = filter === 'ALL'
    ? products
    : products.filter((p: any) => p.listingType === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Marketplace</h1>
        <Button onClick={() => setShowCreateForm(!showCreateForm)}>
          {showCreateForm ? 'Cancel' : '+ List Product'}
        </Button>
      </div>

      {showCreateForm && (
        <div className="mb-6">
          <CreateProductForm onClose={() => setShowCreateForm(false)} />
        </div>
      )}

      <div className="flex gap-2 mb-6">
        {(['ALL', 'SELL', 'RENT', 'BORROW'] as const).map((type) => (
          <Button
            key={type}
            variant={filter === type ? 'default' : 'outline'}
            onClick={() => setFilter(type)}
          >
            {type}
          </Button>
        ))}
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">Loading products...</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-12 text-center">
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            No products found. Be the first to list something!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product: any) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
