import apiBase from "./api";
import { ProductApiData, ProductListData } from "../types/product";

export interface ProductsResponse {
  products: ProductApiData[];
  total: number;
  skip: number;
  limit: number;
}

class ProductApi {
  static async getProducts({
    current = 1,
    limit = 10,
  }: {
    current: number;
    limit: number;
  }): Promise<ProductsResponse> {
    return apiBase<ProductsResponse>("/products", "GET", {
      params: {
        limit: 10,
        skip: (current - 1) * limit,
        select: "title,price,sku,stock,category,thumbnail,meta,description",
      },
    });
  }

  static async createProduct(
    data: Omit<ProductApiData, "id">
  ): Promise<ProductApiData> {
    return apiBase<ProductApiData>("/products/add", "POST", {
      json: { ...data },
    });
  }

  // Note: The updateProduct method is currently not used in the application. I tried but the mock API does not persist updates. It said not found 404 error.
  static async updateProduct(data: ProductApiData): Promise<ProductApiData> {
    return apiBase<ProductApiData>(`/products/${data.id}`, "PUT", {
      json: data,
    });
  }

  static async deleteProduct(id: number): Promise<void> {
    await apiBase(`/products/${id}`, "DELETE");
  }

  static resolve(products: ProductApiData[]): ProductListData[] {
    return products.map((item) => {
      const createdAt = item.meta?.createdAt;
      const added = createdAt
        ? new Date(createdAt).toLocaleDateString("en-US", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })
        : "";

      return {
        ...item,
        selected: false,
        variants: Math.floor(Math.random() * 100) + 1,
        added,
      };
    });
  }
}

export default ProductApi;
