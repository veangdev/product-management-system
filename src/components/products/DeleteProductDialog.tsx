"use client";

import React from "react";
import { Trash2 } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";
import { ProductListData } from "@/lib/types/product";

interface DeleteProductDialogProps {
  product?: ProductListData;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (productId: number) => void;
  loading?: boolean;
  className?: string;
}

function DeleteProductDialog({
  product,
  open,
  onOpenChange,
  onConfirm,
  loading = false,
  className,
}: DeleteProductDialogProps) {
  const handleConfirm = React.useCallback(() => {
    if (product) {
      onConfirm(product.id);
    }
  }, [onConfirm, product]);

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className={cn("mx-4 rounded-2xl", className)}>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2">
            <Trash2 className="h-5 w-5 text-destructive" />
            Delete Product
          </AlertDialogTitle>
          <AlertDialogDescription className="text-left">
            Are you sure you want to delete{" "}
            <span className="font-semibold text-foreground">
              {product?.title}
            </span>
            ?
            <br />
            <span className="text-sm text-muted-foreground mt-1 block">
              This action cannot be undone and will permanently remove the
              product from your inventory.
            </span>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex-col sm:flex-row gap-2">
          <AlertDialogCancel
            className="cursor-pointer w-full sm:w-auto"
            disabled={loading}
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleConfirm}
            disabled={loading}
            className="cursor-pointer w-full sm:w-auto bg-destructive hover:bg-warning focus-visible:ring-red-600/20"
          >
            {loading ? "Deleting..." : "Delete Product"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default React.memo(DeleteProductDialog);
