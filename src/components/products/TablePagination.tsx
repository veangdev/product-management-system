"use client";

import React, { useCallback, useMemo } from "react";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const DEFAULT_MAX_VISIBLE = 5;

interface TablePaginationProps {
  currentPage?: number;
  totalPages?: number;
  itemsPerPage?: number;
  onChange: (page: number) => void;
  className?: string;
}

function TablePagination({
  currentPage = 1,
  totalPages = 0,
  itemsPerPage = 10,
  onChange,
  className,
}: TablePaginationProps) {
  const handlePageChange = useCallback(
    (page: number) => {
      if (page < 1 || page > totalPages) return;
      onChange(page);
    },
    [totalPages, onChange]
  );

  const pages = useMemo(() => {
    const result = [];
    let startPage = Math.max(currentPage - 2, 1);
    const endPage = Math.min(startPage + DEFAULT_MAX_VISIBLE - 1, totalPages);

    if (endPage - startPage < DEFAULT_MAX_VISIBLE - 1) {
      startPage = Math.max(endPage - DEFAULT_MAX_VISIBLE + 1, 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      result.push(
        <Button
          key={i}
          variant={currentPage === i ? "default" : "ghost"}
          size="icon"
          className={cn(
            "h-8 w-8 rounded-lga cursor-pointer",
            currentPage === i
              ? "bg-primary text-background"
              : "bg-primary-muted text-primary hover:bg-gray-100"
          )}
          onClick={() => handlePageChange(i)}
        >
          {i}
        </Button>
      );
    }

    if (startPage > 1) {
      result.unshift(
        <Button
          key="start-ellipsis"
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-lga bg-primary-muted text-primary cursor-default"
          disabled
        >
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      );
    }

    if (endPage < totalPages) {
      result.push(
        <Button
          key="end-ellipsis"
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-lga bg-primary-muted text-primary cursor-default"
          disabled
        >
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      );
    }

    return result;
  }, [currentPage, totalPages, handlePageChange]);

  const showPagination = React.useMemo(() => {
    const start = Math.min((currentPage - 1) * itemsPerPage + 1, totalPages);
    const end = Math.min(currentPage * itemsPerPage, totalPages);
    const total = totalPages;

    return `Showing ${start}-${end} of ${total}`;
  }, [currentPage, totalPages, itemsPerPage]);

  const navButtonClass =
    "h-8 w-8 rounded-lga bg-primary-muted text-primary hover:bg-gray-100 cursor-pointer";

  return (
    <div
      className={cn(
        "flex items-center justify-between bg-background px-5",
        className
      )}
    >
      <div className="px-2 text-sm text-muted-foreground">{showPagination}</div>

      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className={navButtonClass}
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        {pages}

        <Button
          variant="ghost"
          size="icon"
          className={navButtonClass}
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

export default React.memo(TablePagination);
