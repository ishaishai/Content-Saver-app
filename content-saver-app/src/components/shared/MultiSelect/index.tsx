import ArrowIcon from "@/assets/icons/Arrow";
import { useState, useRef, useEffect } from "react";

type MultiSelectProps = {
  options: { label: string; value: string | number }[];
  value: (string | number)[];
  handleChange: (val: (string | number)[]) => void;
  placeholder: string;
};

export default function MultiSelect(props: MultiSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleOption = (optionValue: string | number) => {
    if (props.value?.includes(optionValue)) {
      props.handleChange(props.value?.filter((v) => v !== optionValue));
    } else {
      props.handleChange([...props.value, optionValue]);
    }
  };

  const isSelected = (optionValue: string | number) => {
    return props.value?.includes(optionValue);
  };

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
    if (props.value?.length === 0) return props.placeholder;
    if (props.value?.length === 1) {
      const option = props.options.find((opt) => opt.value === props.value?.[0]);
      return option?.label;
    }
    return `${props.value?.length} selected`;
  };

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="border border-lavender-200 rounded-md p-2 bg-white cursor-pointer flex justify-between items-center sm:text-sm hover:border-lavender-400 transition-colors"
      >
        <span className={props.value?.length === 0 ? "text-gray-400" : "text-gray-700"}>
          {getDisplayText()}
        </span>
        <span className="text-lavender-500">{isOpen ? <ArrowIcon variant="close" /> : <ArrowIcon variant="open"/>}</span>
      </div>

      {isOpen && (
        <div className="absolute z-10 w-full mt-1 border border-lavender-200 rounded-md bg-white shadow-lg max-h-60 overflow-y-auto sm:text-sm">
          {props.options.map((option) => (
            <label
              key={option.value}
              className="flex items-center gap-2 p-2 hover:bg-lavender-50 cursor-pointer transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <input
                type="checkbox"
                checked={isSelected(option.value)}
                onChange={() => toggleOption(option.value)}
                className="w-4 h-4 cursor-pointer accent-lavender-600"
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}