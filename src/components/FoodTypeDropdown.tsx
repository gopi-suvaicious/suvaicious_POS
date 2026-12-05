import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Utensils } from 'lucide-react';
import { FoodTypeFilter } from '../types/pos';
import { FoodTypeMark } from './FoodTypeMark';

interface FoodTypeDropdownProps {
  value: FoodTypeFilter;
  onChange: (value: FoodTypeFilter) => void;
}

const OPTIONS: { value: FoodTypeFilter; label: string }[] = [
  { value: 'all', label: 'All Food Types' },
  { value: 'veg', label: 'Veg' },
  { value: 'non-veg', label: 'Non-Veg' },
];

export const FoodTypeDropdown: React.FC<FoodTypeDropdownProps> = ({
  value,
  onChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const selectedOption =
    OPTIONS.find((opt) => opt.value === value) ?? OPTIONS[0];

  const renderIcon = (optValue: FoodTypeFilter) => {
    if (optValue === 'all') {
      return <Utensils size={14} />;
    }
    return <FoodTypeMark type={optValue} size="sm" />;
  };

  return (
    <div className="cat-dd" ref={containerRef}>
      <button
        type="button"
        className={`cat-dd__trigger ${isOpen ? 'cat-dd__trigger--open' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className="cat-dd__trigger-left">
          <span className="cat-dd__trigger-icon">
            {renderIcon(selectedOption.value)}
          </span>
          <span className="cat-dd__trigger-label">{selectedOption.label}</span>
        </span>
        <ChevronDown
          size={16}
          className={`cat-dd__arrow ${isOpen ? 'cat-dd__arrow--open' : ''}`}
        />
      </button>

      {isOpen && (
        <div
          className="cat-dd__panel cat-dd__panel--down food-dd__panel"
          role="listbox"
          aria-label="Food Type Filter"
        >
          <div className="cat-dd__list">
            {OPTIONS.map((opt) => {
              const isSelected = value === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`cat-dd__row ${
                    isSelected ? 'cat-dd__row--selected' : ''
                  }`}
                  onClick={() => {
                    onChange(opt.value);
                    setIsOpen(false);
                  }}
                >
                  <span className="cat-dd__row-left">
                    <span className="cat-dd__row-icon">
                      {renderIcon(opt.value)}
                    </span>
                    <span>{opt.label}</span>
                  </span>
                  {isSelected && <Check size={14} className="cat-dd__check" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
