// src/hooks/useDateRange.js
import { useState, useCallback } from "react";
import { dateKey } from "@/utils/calendarData";

export function useDateRange() {
  const [startDate, setStartDate] = useState(null);
  const [endDate,   setEndDate]   = useState(null);
  const [hoverDate, setHoverDate] = useState(null);

  const handleDayClick = useCallback((date) => {
    if (!startDate || endDate) {
      setStartDate(date);
      setEndDate(null);
    } else {
      if (date < startDate) {
        setEndDate(startDate);
        setStartDate(date);
      } else {
        setEndDate(date);
      }
      setHoverDate(null);
    }
  }, [startDate, endDate]);

  const clearRange = useCallback(() => {
    setStartDate(null);
    setEndDate(null);
    setHoverDate(null);
  }, []);

  const isStart = (date) =>
    startDate && dateKey(date) === dateKey(startDate);

  const isEnd = (date) =>
    endDate && dateKey(date) === dateKey(endDate);

  const isInRange = (date) => {
    const eff = endDate || hoverDate;
    if (!startDate || !eff) return false;
    const lo = startDate <= eff ? startDate : eff;
    const hi = startDate <= eff ? eff : startDate;
    return date > lo && date < hi;
  };

  return {
    startDate, endDate, hoverDate,
    setHoverDate, handleDayClick, clearRange,
    isStart, isEnd, isInRange,
  };
}
