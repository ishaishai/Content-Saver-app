"use client";
import { useState } from "react";
import "../styles.scss";
import SearchIcon from "@/assets/icons/Search";
import Input from "@/components/shared/Input";
import Dropdown from "@/components/shared/Dropdown";
import MultiSelect from "@/components/shared/MultiSelect";
import DateRangePicker from "@/components/shared/DateRange";

export default function TopSearch(props) {
  const [filters, setFilters] = useState({
    search: null,
    category: null,
    tags: [],
    dateRange: { start: "", end: "" },
  });
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
    props.onFilterChange?.({ ...filters, [field]: value });
  };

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

      <div className={`search-actions ${showMobileFilters ? "mobile-open" : ""}`}>
        <div className="col-span-full md:col-span-2">
          <Dropdown
            options={[{ label: "Style", value: 1 }]}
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
        <div className="col-span-full md:col-span-1 mr-3">
          <DateRangePicker
            startDate={filters.dateRange.start}
            endDate={filters.dateRange.end}
            handleChange={(start, end) =>
              setFilters({ ...filters, dateRange: { start, end } })
            }
            placeholder="Date"
          />
        </div>
      </div>
    </div>
  );
}