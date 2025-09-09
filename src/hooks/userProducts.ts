import { useState, useEffect, useCallback } from "react";

import { ProductFormData } from "@/lib/validation/validations";
import ProductApi, { ProductsResponse } from "@/lib/api/productApi";
import {
  PaginationInfo,
  ProductApiData,
  ProductListData,
} from "@/lib/types/product";
import { DEFAULT_LIMIT } from "@/lib/constants/product";

export default function useProducts() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [products, setProducts] = useState<ProductApiData[]>([]);

  const [pagination, setPagination] = useState<PaginationInfo>({
    totalItems: 0,
    totalPages: 0,
    currentPage: 1,
    itemsPerPage: DEFAULT_LIMIT,
  });

  const fetchProducts = useCallback(
    async (args: { current: number; limit: number }) => {
      setLoading(true);
      setError(null);
      try {
        const response: ProductsResponse = await ProductApi.getProducts(args);

        setProducts(ProductApi.resolve(response.products));

        setPagination({
          currentPage: args.current,
          itemsPerPage: args.limit,
          totalItems: response.total,
          totalPages: Math.ceil(response.total / args.limit),
        });
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const goToPage = useCallback(
    (page: number) => {
      const newPage = Math.max(1, Math.min(page, pagination.totalPages));
      setPagination((prev) => ({ ...prev, currentPage: newPage }));
    },
    [pagination.totalPages]
  );

  const createProduct = async (data: Omit<ProductFormData, "id">) => {
    setLoading(true);
    try {
      const createData = {
        description: data.description,
        sku: data.sku,
        price: parseInt(data.price),
        stock: parseInt(data.quantity),
        category: data.category,
        title: data.title,
        id: pagination.totalItems + 1,
        discountPercentage: parseInt(data.discountPercentage || "0"),
        meta: {
          createdAt: new Date().toISOString(),
        },
      };

      const newProduct = await ProductApi.createProduct(createData);

      setProducts((prev) => [{ ...newProduct, ...createData }, ...prev]);
      setPagination((prev) => ({
        ...prev,
        totalItems: prev.totalItems + 1,
        totalPages: Math.ceil((prev.totalItems + 1) / prev.itemsPerPage),
      }));
      return newProduct;
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateProduct = useCallback(async (data: ProductApiData) => {
    setLoading(true);
    try {
      // const result = await ProductApi.updateProduct(data);
      const updated = { ...data };
      setProducts((prev) =>
        prev.map((p) => (p.id === updated.id ? updated : p))
      );
      return updated;
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteProduct = useCallback(async (id: number) => {
    setLoading(true);
    try {
      await ProductApi.deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
      setPagination((prev) => ({
        ...prev,
        totalItems: prev.totalItems - 1,
        totalPages: Math.ceil((prev.totalItems - 1) / prev.itemsPerPage),
      }));
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts({
      current: pagination.currentPage,
      limit: DEFAULT_LIMIT,
    });
  }, [fetchProducts, pagination.currentPage]);

  return {
    products: products as ProductListData[],
    loading,
    error,
    pagination,
    setProducts,
    goToPage,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct,
  };
}
