"use client";

import { last } from "lodash";
import React, { useCallback, useMemo } from "react";
import { Edit, Trash2, ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Image from "next/image";
import { cn } from "@/lib/utils";
import CustomCheckbox from "../CustomCheckbox";
import TablePagination from "./TablePagination";
import { PaginationInfo, ProductListData } from "@/lib/types/product";

interface ProductTableProps {
  list: ProductListData[];
  className?: string;
  pagination: PaginationInfo;
  isLoading?: boolean;
  onPagination: (page: number) => void;
  onChange?: (items: ProductListData[]) => void;
  onAction: (id: number, action: string) => void;
}

function ProductTable({
  list,
  className,
  pagination,
  onAction,
  onPagination,
}: ProductTableProps) {
  const [selectedList, setSelectedList] = React.useState<number[]>([]);
  const [selectAllChecked, setSelectAllChecked] = React.useState(false);

  const handleSelectAll = useCallback((checked: boolean) => {
    setSelectAllChecked(checked);
    if (false === checked) setSelectedList([]);
  }, []);

  const handleSelectProduct = useCallback(
    (productId: number, checked: boolean) => {
      setSelectedList((prev) => {
        if (checked) {
          setSelectAllChecked(list.length === prev.length + 1);
          return [...prev, productId];
        }
        setSelectAllChecked(false);
        return prev.filter((id) => id !== productId);
      });
    },
    [list, setSelectAllChecked]
  );

  const handlePaginationChange = useCallback(
    (page: number) => onPagination(page),
    [onPagination]
  );

  React.useEffect(() => {
    setSelectedList((prev) =>
      selectAllChecked ? list.map((item) => item.id) : [...prev]
    );
  }, [selectAllChecked, list]);

  const isIndeterminate = useMemo(
    () => list.some((item) => item.selected) && !selectAllChecked,
    [list, selectAllChecked]
  );

  const navCellClass = "text-secondary font-normal text-sm leading-5";

  return (
    <div
      className={cn(
        "space-y-4 rounded-lg border-0 py-2 pb-4 shadow-[var(--shadow-table)]",
        className
      )}
    >
      <Table className="border-b border-border bg-background">
        <TableHeader>
          <TableRow className="h-14 hover:bg-background">
            <TableHead>
              <CustomCheckbox
                checked={selectAllChecked}
                onCheckedChange={handleSelectAll}
                aria-label="Select all products"
                className="ml-5 h-5 w-5 cursor-pointer"
                data-indeterminate={isIndeterminate || undefined}
              />
            </TableHead>

            {["Product", "SKU", "Category", "Stock", "Price", "Added"].map(
              (header) => (
                <TableHead
                  key={header}
                  className={cn(
                    "pr-8",
                    header === "Product" && "w-75",
                    header === "SKU" && "w-50"
                  )}
                >
                  <div className="flex items-center justify-between gap-2 pr-6">
                    {header}
                    {["SKU", "Category"].includes(header) ? null : (
                      <ChevronDown className="h-4 w-4 cursor-pointer" />
                    )}
                  </div>
                </TableHead>
              )
            )}

            <TableHead className="w-[120px]">Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {list.map((product) => (
            <TableRow
              key={product.id}
              className={cn(
                "cursor-pointer !py-8",
                selectedList.includes(product.id) && "bg-gray-25",
                last(list) === product && "border"
              )}
            >
              <TableCell>
                <Checkbox
                  checked={selectedList.includes(product.id)}
                  onCheckedChange={(checked) =>
                    handleSelectProduct(product.id, checked as boolean)
                  }
                  aria-label={`Select ${product.title}`}
                  className="ml-5 h-5 w-5 cursor-pointer"
                />
              </TableCell>

              <TableCell>
                <div className="flex items-center gap-3">
                  <div className="relative h-10 w-10 flex-shrink-0 rounded-md bg-border">
                    {product?.thumbnail && (
                      <Image
                        src={product?.thumbnail || ""}
                        alt={product.title || "Product image"}
                        fill
                        className="object-cover rounded-md"
                      />
                    )}
                  </div>
                  <div>
                    <div className="text-foreground font-normal text-sm leading-5">
                      {product.title}
                    </div>
                    <div className="text-secondary font-normal text-sm leading-5">
                      {product.variants} Variants
                    </div>
                  </div>
                </div>
              </TableCell>

              <TableCell className={navCellClass}>
                <span className="cursor-pointer text-primary hover:underline">
                  {product.sku}
                </span>
              </TableCell>
              <TableCell className={navCellClass}>{product.category}</TableCell>
              <TableCell className={navCellClass}>{product.stock}</TableCell>
              <TableCell className={navCellClass}>
                ${product.price.toFixed(2)}
              </TableCell>
              <TableCell className={navCellClass}>{product.added}</TableCell>

              <TableCell>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 cursor-pointer hover:text-primary"
                    onClick={() => onAction(product.id, "edit")}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 cursor-pointer hover:text-warning"
                    onClick={() => onAction(product.id, "delete")}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <TablePagination {...pagination} onChange={handlePaginationChange} />
    </div>
  );
}

export default React.memo(ProductTable);
