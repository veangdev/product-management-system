"use client";

import React from "react";
import { Search, Download, Plus } from "lucide-react";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface ActionsBarProps {
  className?: string;
  searchOrderText?: string;
  onChange?: () => void;
  onSearch?: (value: string) => void;
}

function ActionsBar({
  onChange,
  onSearch,
  searchOrderText,
  className,
}: ActionsBarProps) {
  const handleSearchOrder = React.useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onSearch?.(e.target.value);
    },
    [onSearch]
  );

  const handleExportProduct = React.useCallback(() => {
    // TODO: implement export logic
  }, []);

  return (
    <div
      className={cn(
        "flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-background",
        className
      )}
    >
      <div className="relative flex-1 min-w-[200px]">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          type="text"
          placeholder="Search order..."
          className="h-10 w-full pl-8 text-sm rounded-lg"
          value={searchOrderText}
          onChange={handleSearchOrder}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2 md:gap-4">
        <Button
          variant="outline"
          size="sm"
          className="h-10 cursor-pointer text-primary text-sm font-normal bg-primary-muted rounded-lg flex items-center gap-1"
          onClick={handleExportProduct}
        >
          <Download className="h-4 w-4" />
          Export
        </Button>

        <Button
          size="sm"
          className="h-10 border-none text-sm cursor-pointer bg-primary rounded-lg flex items-center gap-2 !pr-3"
          onClick={onChange}
        >
          <Plus className="h-5 w-5" />
          Add Product
        </Button>
      </div>
    </div>
  );
}

export default React.memo(ActionsBar);
