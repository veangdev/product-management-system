"use client";

import React from "react";
import { isEmpty } from "lodash";

import useProducts from "@/hooks/userProducts";
import { ProductListData } from "@/lib/types/product";
import ActionsBar from "@/components/products/ActionsBar";
import { useFilterStore } from "@/lib/stores/productStore";
import ActionFiler from "@/components/products/ActionFiler";
import ProductForm from "@/components/products/ProductForm";
import ProductTable from "@/components/products/ProductTable";
import { ProductFormData } from "@/lib/validation/validations";
import DashboardLayout from "@/components/layout/DashboardLayout";
import DeleteProductDialog from "@/components/products/DeleteProductDialog";

export default function ProductPage() {
  const [isOpenForm, setIsOpenForm] = React.useState(false);
  const [isUpdate, setIsUpdate] = React.useState(false);
  const [openDelete, setOpenDelete] = React.useState(false);
  const [searchOrderText, setSearchOrderText] = React.useState("");
  const [selectedProduct, setSelectedProduct] = React.useState<
    ProductListData | undefined
  >(undefined);

  const { currentTab, date, searchText, sortBy, ...rest } = useFilterStore();

  const {
    loading,
    products,
    pagination,
    goToPage,
    setProducts,
    createProduct,
    updateProduct,
    deleteProduct,
  } = useProducts();

  const productFormData = React.useMemo(() => {
    if (!selectedProduct) return;
    const { stock, price, discountPercentage, ...rest } = selectedProduct;

    return {
      ...rest,
      price: price.toLocaleString(),
      discountPercentage: discountPercentage?.toLocaleString() || "0",
      quantity: stock.toLocaleString(),
    };
  }, [selectedProduct]);

  const handleTableChange = React.useCallback(
    (items: ProductListData[]) => {
      setProducts(items);
    },
    [setProducts]
  );

  const handlePaginationChange = React.useCallback(
    (page: number) => goToPage(page),
    [goToPage]
  );

  const handleProductAction = React.useCallback(
    (id: number, action: string) => {
      const product = products.find((p) => p.id === id);
      if (!product) return;

      setSelectedProduct(product);

      if (action === "edit") {
        setIsUpdate(true);
      } else if (action === "delete") {
        setOpenDelete(true);
      }
    },
    [products]
  );

  const handleConfirmDelete = React.useCallback(async () => {
    if (!selectedProduct?.id) return;
    await deleteProduct(selectedProduct.id);
    setOpenDelete(false);
    setSelectedProduct(undefined);
  }, [deleteProduct, selectedProduct]);

  const handleUpdate = React.useCallback(
    async (data: ProductFormData) => {
      if (isEmpty(selectedProduct?.id)) return;

      const updateData = {
        description: data.description,
        sku: data.sku,
        price: parseInt(data.price),
        stock: parseInt(data.quantity),
        category: data.category,
        title: data.title,
        discountPercentage: parseInt(data.discountPercentage || "0"),
        id: selectedProduct?.id || 0,
        meta: {
          createdAt: new Date().toISOString(),
        },
      };
      updateProduct(updateData);
    },
    [updateProduct, selectedProduct]
  );

  if (isUpdate) {
    return (
      <DashboardLayout title="Edit Product">
        <div className="flex flex-col gap-4">
          <ProductForm
            mode="edit"
            defaultValues={productFormData}
            onCancel={() => {
              setIsUpdate(false);
              setSelectedProduct(undefined);
            }}
            onSubmit={handleUpdate}
          />
        </div>
      </DashboardLayout>
    );
  }

  if (isOpenForm) {
    return (
      <DashboardLayout title="Add Product">
        <div className="flex flex-col gap-4">
          <ProductForm
            onCancel={() => setIsOpenForm(false)}
            onSubmit={createProduct}
            mode="create"
          />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Products">
      <div className="flex flex-col gap-4">
        <ActionsBar
          searchOrderText={searchOrderText}
          onSearch={setSearchOrderText}
          onChange={() => setIsOpenForm(true)}
        />

        <ActionFiler
          date={date}
          sortBy={sortBy}
          currentTab={currentTab}
          searchText={searchText}
          {...rest}
        />

        <ProductTable
          list={products}
          isLoading={loading}
          pagination={pagination}
          onChange={handleTableChange}
          onAction={handleProductAction}
          onPagination={handlePaginationChange}
        />
      </div>

      <DeleteProductDialog
        open={openDelete}
        product={selectedProduct}
        onOpenChange={setOpenDelete}
        onConfirm={handleConfirmDelete}
      />
    </DashboardLayout>
  );
}
