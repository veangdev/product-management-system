"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Search, SlidersHorizontal } from "lucide-react";

import DatePicker from "../DatePicker";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FILTER_TABS } from "@/lib/constants/product";
import { ActionFilterState } from "@/lib/stores/productStore";

interface ActionFilterProps extends ActionFilterState {
  className?: string;
}

function ActionFiler({
  date,
  currentTab,
  searchText,
  sortBy,
  className,
  setSearch,
  setTab,
  setDate,
  setFilter,
}: ActionFilterProps) {
  return (
    <div
      className={cn(
        "flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-3 flex-wrap",
        className
      )}
    >
      <div className="flex flex-wrap gap-2 border rounded-lg p-1">
        {FILTER_TABS.map(({ name, tab }) => (
          <Button
            key={tab}
            size="sm"
            variant="ghost"
            className={cn(
              "cursor-pointer text-secondary hover:text-primary",
              currentTab === tab && "bg-primary-muted text-primary"
            )}
            onClick={() => setTab(tab)}
          >
            {name}
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2 md:gap-3 w-full md:w-auto">
        <div className="relative flex-1 min-w-[150px] md:min-w-[250px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary-muted" />
          <Input
            value={searchText}
            placeholder="Search product..."
            className="h-10 w-full pl-8 text-sm"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex-shrink-0">
          <DatePicker date={date} onSelect={setDate} />
        </div>

        <Button
          variant="outline"
          size="sm"
          className={cn(
            "cursor-pointer h-10 gap-2 bg-transparent text-secondary-muted font-normal text-sm transition-all duration-300 flex-shrink-0",
            sortBy === "desc" && "text-primary"
          )}
          onClick={() => setFilter(sortBy === "asc" ? "desc" : "asc")}
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
        </Button>
      </div>
    </div>
  );
}

export default React.memo(ActionFiler);
