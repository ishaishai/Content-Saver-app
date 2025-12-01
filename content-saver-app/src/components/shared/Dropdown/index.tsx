import ArrowIcon from "@/assets/icons/Arrow";
import { useState, useRef, useEffect } from "react";

type InputProps = {
  options: { label: string; value: string | number }[];
  value: string | number;
  handleChange: (val: string | number) => void;
  placeholder: string;
};

export default function Dropdown(props: InputProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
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
    if (!props.value) return props.placeholder;
    const option = props.options.find((opt) => opt.value === props.value);
    return option?.label || props.placeholder;
  };

  const handleSelect = (optionValue: string | number) => {
    props.handleChange(optionValue);
    setIsOpen(false);
  };

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="border border-gray-100 rounded-md p-2 bg-white cursor-pointer flex justify-between items-center sm:text-sm"
      >
        <span className={!props.value ? "text-gray-400" : ""}>
          {getDisplayText()}
        </span>
        <span className="text-gray-500">{isOpen ? <ArrowIcon variant="close" /> : <ArrowIcon variant="open"/>}</span>
      </div>

      {isOpen && (
        <div className="absolute z-10 w-full mt-1 border border-gray-100 rounded-md bg-white shadow-lg max-h-60 overflow-y-auto sm:text-sm">
          {props.options.map((option) => (
            <div
              key={option.value}
              onClick={() => handleSelect(option.value)}
              className={`p-2 hover:bg-gray-50 cursor-pointer ${
                props.value === option.value ? "bg-blue-50 text-blue-600" : ""
              }`}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}