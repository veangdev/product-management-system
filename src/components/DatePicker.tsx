"use client";

import * as React from "react";
import { format as formatter } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface DatePickerProps {
  date?: Date;
  format?: string;
  className?: string;
  onSelect?: (date?: Date) => void;
}

function DatePicker({
  date,
  format = "MMM do, yyyy",
  onSelect,
}: DatePickerProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="cursor-pointer h-10 gap-2 bg-background justify-start text-secondary-muted hover:text-primary font-normal text-sm"
        >
          <CalendarIcon className="h-4 w-4 text-secondary-muted" />
          {date ? formatter(date, format) : "Select Date"}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={date}
          onSelect={onSelect}
          className="cursor-pointer text-secondary-muted font-normal text-sm"
        />
      </PopoverContent>
    </Popover>
  );
}

export default React.memo(DatePicker);
