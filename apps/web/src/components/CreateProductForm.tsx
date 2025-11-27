'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useProducts } from '@/hooks/useProducts';

export default function CreateProductForm({ onClose }: { onClose?: () => void }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    condition: 'GOOD',
    listingType: 'SELL',
    categoryId: '',
  });
  
  const { createProduct, isCreating } = useProducts();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    createProduct(
      {
        ...formData,
        price: parseFloat(formData.price),
      },
      {
        onSuccess: () => {
          setFormData({
            title: '',
            description: '',
            price: '',
            condition: 'GOOD',
            listingType: 'SELL',
            categoryId: '',
          });
          onClose?.();
        },
      }
    );
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold mb-6">List a Product</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />
        </div>

        <div>
          <Label htmlFor="description">Description</Label>
          <textarea
            id="description"
            className="w-full p-3 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
            rows={4}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
          />
        </div>

        <div>
          <Label htmlFor="price">Price (€)</Label>
          <Input
            id="price"
            type="number"
            step="0.01"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            required
          />
        </div>

        <div>
          <Label htmlFor="condition">Condition</Label>
          <select
            id="condition"
            className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
            value={formData.condition}
            onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
          >
            <option value="NEW">New</option>
            <option value="LIKE_NEW">Like New</option>
            <option value="GOOD">Good</option>
            <option value="FAIR">Fair</option>
            <option value="POOR">Poor</option>
          </select>
        </div>

        <div>
          <Label htmlFor="listingType">Listing Type</Label>
          <select
            id="listingType"
            className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
            value={formData.listingType}
            onChange={(e) => setFormData({ ...formData, listingType: e.target.value })}
          >
            <option value="SELL">Sell</option>
            <option value="RENT">Rent</option>
            <option value="BORROW">Borrow</option>
          </select>
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="submit" disabled={isCreating} className="flex-1">
            {isCreating ? 'Creating...' : 'Create Listing'}
          </Button>
          {onClose && (
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
