import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useMarketplaceStore } from '@/lib/store';

export function useProducts() {
  const queryClient = useQueryClient();
  const { products, setProducts, addProduct, removeProduct } = useMarketplaceStore();

  const { data, isLoading, error } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const response = await api.get('/products');
      setProducts(response.data);
      return response.data;
    },
  });

  const createProductMutation = useMutation({
    mutationFn: async (productData: any) => {
      const response = await api.post('/products', productData);
      return response.data;
    },
    onSuccess: (newProduct) => {
      addProduct(newProduct);
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });

  const updateProductMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const response = await api.put(`/products/${id}`, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });

  const deleteProductMutation = useMutation({
    mutationFn: async (productId: string) => {
      await api.delete(`/products/${productId}`);
      return productId;
    },
    onSuccess: (productId) => {
      removeProduct(productId);
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });

  return {
    products: data || products,
    isLoading,
    error,
    createProduct: createProductMutation.mutate,
    updateProduct: updateProductMutation.mutate,
    deleteProduct: deleteProductMutation.mutate,
    isCreating: createProductMutation.isPending,
  };
}
