export interface ProductApiData {
  id: number;
  title: string;
  price: number;
  sku: string;
  stock: number;
  category: string;
  thumbnail?: string;
  description?: string;
  discountPercentage?: number;
  meta?: {
    createdAt: string;
  };
}

export interface ProductListData extends ProductApiData {
  variants: number;
  added: string;
  selected: boolean;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}
