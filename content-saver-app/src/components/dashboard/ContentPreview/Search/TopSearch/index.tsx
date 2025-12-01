"use client";
import { useMemo, useState } from "react";
import "../styles.scss";
import SearchIcon from "@/assets/icons/Search";
import Input from "@/components/shared/Input";
import Dropdown from "@/components/shared/Dropdown";
import MultiSelect from "@/components/shared/MultiSelect";
import DateRangePicker from "@/components/shared/DateRange";
import { useAppSelector } from "@/store/hooks";

interface TopSearchProps {
  onFilterChange?: (filters: any) => void;
}

export default function TopSearch({ onFilterChange }: TopSearchProps) {
  const [filters, setFilters] = useState({
    search: null,
    category: null,
    tags: [],
    dateRange: { start: "", end: "" },
  });
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const { categories } = useAppSelector((state) => state.metadata);

  const handleFilterChange = (field, value) => {
    const updatedFilters = { ...filters, [field]: value };
    setFilters(updatedFilters);
    onFilterChange?.(updatedFilters);
  };

  const categoriesOptions = useMemo(() => {
    return categories.map((category) => ({
      label: category.name,
      value: category.id,
    }));
  }, [categories]);

  return (
    <div className="search-container">
      <div className="col-start-1 col-span-3 md:col-span-4 lg:col-span-3 pl-4 mr-3">
        <Input
          icon={<SearchIcon />}
          placeholder="Search"
          value={filters.search}
          handleChange={(val) => handleFilterChange("search", val)}
        />
      </div>

      {/* Mobile filter toggle button - only visible below md */}
      <div className="col-span-1 md:col-span-3 md:col-start-5 lg:hidden pl-4 mr-3">
        <button
          onClick={() => setShowMobileFilters(!showMobileFilters)}
          className="w-full border border-gray-300 rounded-md p-2 bg-white flex justify-between items-center"
        >
          <span>Filters</span>
          <span>{showMobileFilters ? "▲" : "▼"}</span>
        </button>
      </div>

      <div
        className={`search-actions ${showMobileFilters ? "mobile-open" : ""}`}
      >
        <div className="col-span-full md:col-span-2">
          <Dropdown
            options={categoriesOptions}
            placeholder="Category:"
            value={filters.category}
            handleChange={(val) => handleFilterChange("category", val)}
          />
        </div>
        <div className="col-span-full md:col-span-2">
          <MultiSelect
            options={[{ label: "some tag", value: 1 }]}
            placeholder="Tags:"
            value={filters.tags}
            handleChange={(val) => handleFilterChange("tags", val)}
          />
        </div>
        <div className="col-span-full md:col-span-2 mr-3">
          <DateRangePicker
            startDate={filters.dateRange.start}
            endDate={filters.dateRange.end}
            handleChange={(start, end) =>
              handleFilterChange("dateRange", { start, end })
            }
            placeholder="Date"
          />
        </div>
      </div>
    </div>
  );
}
