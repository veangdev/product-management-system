"use client";

import React from "react";
import { X, Plus, Save } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { ProductFormData, productSchema } from "@/lib/validation/validations";
import { ProductFormSection, ProductFormFormField } from "./ProductFormSection";

interface ProductFormProps {
  onCancel?: () => void;
  onSubmit?: (data: ProductFormData) => void;
  defaultValues?: ProductFormData;
  mode: "create" | "edit";
}

function ProductForm({
  onCancel,
  onSubmit,
  defaultValues,
  mode,
}: ProductFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      title: "",
      description: "",
      category: "",
      price: "",
      discountPercentage: "",
      sku: "",
      quantity: "",
      ...defaultValues,
    },
  });

  const formData = watch();

  const handleCancel = React.useCallback(() => {
    reset();
    onCancel?.();
  }, [onCancel, reset]);

  const submitForm = React.useCallback(
    (data: ProductFormData) => {
      onSubmit?.(data);
      handleCancel();
    },
    [onSubmit, handleCancel]
  );

  return (
    <form onSubmit={handleSubmit(submitForm)} className="w-full min-h-screen">
      <div className="w-full mx-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-primary font-medium">Product</span>
            <span>›</span>
            <span className="text-secondary font-medium">Add Product</span>
          </div>

          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleCancel}
              className="h-10 cursor-pointer text-sm gap-2"
            >
              <X className="w-5 h-5 text-gray-400" />
              Cancel
            </Button>

            <Button
              type="submit"
              size="sm"
              className="h-10 cursor-pointer text-sm gap-2"
            >
              {mode === "create" ? (
                <Plus className="!h-5 !w-5" />
              ) : (
                <Save className="!h-5 !w-5" />
              )}
              {mode === "create" ? "Add Product" : "Save Product"}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <ProductFormSection title="General Information">
              <ProductFormFormField
                id="productName"
                label="Product Name"
                placeholder="Type product name here..."
                {...register("title")}
                error={errors.title?.message}
              />
              <ProductFormFormField
                id="description"
                label="Description"
                placeholder="Type product description here..."
                {...register("description")}
                as="textarea"
                error={errors.description?.message}
              />
            </ProductFormSection>

            <ProductFormSection title="Pricing">
              <ProductFormFormField
                id="price"
                label="Base Price"
                placeholder="Type base price here..."
                prefix="$"
                {...register("price")}
                error={errors.price?.message}
              />
              <ProductFormFormField
                id="discountPercentage"
                label="Discount Percentage (%)"
                placeholder="Type discount percentage..."
                {...register("discountPercentage")}
                error={errors.discountPercentage?.message}
              />
            </ProductFormSection>

            <ProductFormSection title="Inventory">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ProductFormFormField
                  id="sku"
                  label="SKU"
                  placeholder="Type product SKU here..."
                  {...register("sku")}
                  error={errors.sku?.message}
                />
                <ProductFormFormField
                  id="quantity"
                  label="Quantity"
                  placeholder="Type product quantity here..."
                  {...register("quantity")}
                  error={errors.quantity?.message}
                />
              </div>
            </ProductFormSection>
          </div>

          <div className="lg:col-span-1">
            <ProductFormSection title="Category">
              <Label
                htmlFor="category"
                className="text-gray-300 mb-2 block text-sm font-medium"
              >
                Product Category
              </Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setValue("category", value)}
              >
                <SelectTrigger className="w-full !h-10 rounded-lg">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="electronics">Electronics</SelectItem>
                  <SelectItem value="clothing">Clothing</SelectItem>
                  <SelectItem value="books">Books</SelectItem>
                  <SelectItem value="home">Home & Garden</SelectItem>
                  <SelectItem value="sports">Sports & Outdoors</SelectItem>
                  <SelectItem value="toys">Toys & Games</SelectItem>
                  <SelectItem value="beauty">Beauty & Personal Care</SelectItem>
                  <SelectItem value="automotive">Automotive</SelectItem>
                </SelectContent>
              </Select>
              {errors.category && (
                <p className="text-destructive text-sm mt-1">
                  {errors.category.message}
                </p>
              )}
            </ProductFormSection>
          </div>
        </div>
      </div>
    </form>
  );
}

export default React.memo(ProductForm);
