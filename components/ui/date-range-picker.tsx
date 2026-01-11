"use client";

import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Calendar } from "lucide-react";

interface DateRangePickerProps {
  className?: string;
  placeholder?: string;
}

export function DateRangePicker({ 
  className = "h-9 w-48", 
  placeholder = "dd/mm/yyyy - dd/mm/yyyy" 
}: DateRangePickerProps) {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  return (
    <div className="relative">
      <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 pointer-events-none z-10" />
      <DatePicker
        selected={startDate}
        onChange={(dates) => {
          const [start, end] = dates as [Date | null, Date | null];
          setStartDate(start);
          setEndDate(end);
        }}
        startDate={startDate}
        endDate={endDate}
        selectsRange
        dateFormat="dd/MM/yyyy"
        placeholderText={placeholder}
        className={`${className} rounded-md border border-input bg-background pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#F26522] focus:border-[#F26522]`}
        wrapperClassName="w-full"
      />
    </div>
  );
}

