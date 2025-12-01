import CalenderIcon from "@/assets/icons/Calender";
import { useState, useRef, useEffect } from "react";

type DateRangeProps = {
  startDate: string; // ISO format: YYYY-MM-DD
  endDate: string; // ISO format: YYYY-MM-DD
  handleChange: (startDate: string, endDate: string) => void;
  placeholder?: string;
};

export default function DateRangePicker(props: DateRangeProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [tempStartDate, setTempStartDate] = useState(props.startDate);
  const [tempEndDate, setTempEndDate] = useState(props.endDate);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getDisplayText = () => {
    if (!props.startDate && !props.endDate) {
      return props.placeholder || "Select date range";
    }
    if (props.startDate && props.endDate) {
      return `${formatDate(props.startDate)} - ${formatDate(props.endDate)}`;
    }
    if (props.startDate) {
      return `From ${formatDate(props.startDate)}`;
    }
    return `Until ${formatDate(props.endDate)}`;
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const handleApply = () => {
    props.handleChange(tempStartDate, tempEndDate);
    setIsOpen(false);
  };

  const handleClear = () => {
    setTempStartDate("");
    setTempEndDate("");
    props.handleChange("", "");
  };

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="border border-sunset-200 rounded-md p-2 bg-white cursor-pointer flex justify-between items-center hover:border-sunset-400 transition-colors"
      >
        <span
          className={
            !props.startDate && !props.endDate ? "text-gray-400" : "text-gray-700"
          }
        >
          {getDisplayText()}
        </span>
        <span className="text-sunset-500"><CalenderIcon/></span>
      </div>

      {/* Dropdown with date inputs */}
      {isOpen && (
        <div className="absolute z-10 w-full mt-1 border border-sunset-200 rounded-md bg-white shadow-lg p-4">
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-sunset-700 mb-1">
                Start Date
              </label>
              <input
                type="date"
                value={tempStartDate}
                onChange={(e) => setTempStartDate(e.target.value)}
                max={tempEndDate || undefined}
                className="w-full border border-sunset-200 rounded-md p-2 focus:ring-sunset-500 focus:border-sunset-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-sunset-700 mb-1">
                End Date
              </label>
              <input
                type="date"
                value={tempEndDate}
                onChange={(e) => setTempEndDate(e.target.value)}
                min={tempStartDate || undefined}
                className="w-full border border-sunset-200 rounded-md p-2 focus:ring-sunset-500 focus:border-sunset-500"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={handleClear}
                className="flex-1 px-3 py-2 border border-sunset-300 rounded-md hover:bg-sunset-50 transition-colors"
              >
                Clear
              </button>
              <button
                onClick={handleApply}
                className="flex-1 px-3 py-2 bg-sunset-600 text-white rounded-md hover:bg-sunset-700 transition-colors"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}