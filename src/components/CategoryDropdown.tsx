import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CakeSlice,
  Check,
  ChevronDown,
  Coffee,
  Croissant,
  Flame,
  LayoutGrid,
  Pencil,
  Plus,
  Sandwich,
  Search,
  Soup,
  Trash2,
  Utensils,
  X,
} from 'lucide-react';
import { CategoryItem } from '../types/pos';

interface CategoryDropdownProps {
  categories: CategoryItem[];
  selectedCategory: string;
  availableCountByCategory: Record<string, number>;
  isEditMode: boolean;
  onSelectCategory: (category: string) => void;
  onAddCategory: (name: string) => void;
  onEditCategory: (id: string, newName: string) => void;
  onDeleteCategory: (id: string) => void;
}

function getCategoryIcon(name: string): React.ReactNode {
  const n = name.toLowerCase();
  if (n === 'all items' || n === 'all categories') return <LayoutGrid size={15} />;
  if (n.includes('main')) return <Utensils size={15} />;
  if (n.includes('biryani') || n.includes('rice')) return <Flame size={15} />;
  if (n.includes('bread') || n.includes('naan')) return <Croissant size={15} />;
  if (n.includes('burger') || n.includes('pizza')) return <Sandwich size={15} />;
  if (n.includes('beverage') || n.includes('drink') || n.includes('coffee'))
    return <Coffee size={15} />;
  if (n.includes('starter')) return <Soup size={15} />;
  if (n.includes('dessert') || n.includes('sweet')) return <CakeSlice size={15} />;
  return <Utensils size={15} />;
}

export const CategoryDropdown: React.FC<CategoryDropdownProps> = ({
  categories,
  selectedCategory,
  availableCountByCategory,
  isEditMode,
  onSelectCategory,
  onAddCategory,
  onEditCategory,
  onDeleteCategory,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [openUpward, setOpenUpward] = useState(false);
  const [catSearch, setCatSearch] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renamingText, setRenamingText] = useState('');

  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
        setIsAdding(false);
        setRenamingId(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setIsAdding(false);
        setRenamingId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const toggleOpen = () => {
    if (!isOpen && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      setOpenUpward(spaceBelow < 360 && rect.top > 360);
    }
    setIsOpen((prev) => !prev);
  };

  const filteredCategories = useMemo(() => {
    const q = catSearch.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter((c) => c.name.toLowerCase().includes(q));
  }, [categories, catSearch]);

  const showAllRow =
    !catSearch.trim() ||
    'all categories'.includes(catSearch.trim().toLowerCase());

  const selectedLabel =
    selectedCategory === 'All Items' ? 'All Categories' : selectedCategory;
  const selectedCount = availableCountByCategory[selectedCategory] ?? 0;

  const handleCreate = () => {
    if (!newCatName.trim()) return;
    onAddCategory(newCatName.trim());
    setNewCatName('');
    setIsAdding(false);
  };

  const handleRenameSave = (id: string) => {
    if (renamingText.trim()) {
      onEditCategory(id, renamingText.trim());
    }
    setRenamingId(null);
  };

  return (
    <div className="cat-dd" ref={containerRef}>
      <button
        ref={triggerRef}
        type="button"
        className={`cat-dd__trigger ${isOpen ? 'cat-dd__trigger--open' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={toggleOpen}
      >
        <span className="cat-dd__trigger-left">
          <span className="cat-dd__trigger-icon">
            {getCategoryIcon(selectedLabel)}
          </span>
          <span className="cat-dd__trigger-label">{selectedLabel}</span>
          <span className="cat-dd__count-badge">{selectedCount}</span>
        </span>
        <ChevronDown
          size={16}
          className={`cat-dd__arrow ${isOpen ? 'cat-dd__arrow--open' : ''}`}
        />
      </button>

      {isOpen && (
        <div
          className={`cat-dd__panel ${
            openUpward ? 'cat-dd__panel--up' : 'cat-dd__panel--down'
          }`}
          role="listbox"
          aria-label="Food Categories"
        >
          <div className="cat-dd__search">
            <Search size={14} className="cat-dd__search-icon" />
            <input
              type="text"
              value={catSearch}
              onChange={(e) => setCatSearch(e.target.value)}
              placeholder="Search categories..."
              aria-label="Search categories"
            />
          </div>

          <div className="cat-dd__list">
            {showAllRow && (
              <button
                type="button"
                role="option"
                aria-selected={selectedCategory === 'All Items'}
                className={`cat-dd__row ${
                  selectedCategory === 'All Items' ? 'cat-dd__row--selected' : ''
                }`}
                onClick={() => {
                  onSelectCategory('All Items');
                  setIsOpen(false);
                }}
              >
                <span className="cat-dd__row-left">
                  <span className="cat-dd__row-icon">
                    <LayoutGrid size={15} />
                  </span>
                  <span>All Categories</span>
                </span>
                <span className="cat-dd__row-right">
                  <span className="cat-dd__count-badge">
                    {availableCountByCategory['All Items'] ?? 0}
                  </span>
                  {selectedCategory === 'All Items' && (
                    <Check size={14} className="cat-dd__check" />
                  )}
                </span>
              </button>
            )}

            {filteredCategories.map((cat) => {
              const isSelected = selectedCategory === cat.name;
              const isRenaming = renamingId === cat.id;

              if (isRenaming) {
                return (
                  <div key={cat.id} className="cat-dd__inline-edit">
                    <input
                      type="text"
                      value={renamingText}
                      autoFocus
                      onChange={(e) => setRenamingText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleRenameSave(cat.id);
                        if (e.key === 'Escape') setRenamingId(null);
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => handleRenameSave(cat.id)}
                      title="Save"
                    >
                      <Check size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setRenamingId(null)}
                      title="Cancel"
                    >
                      <X size={13} />
                    </button>
                  </div>
                );
              }

              return (
                <div
                  key={cat.id}
                  className={`cat-dd__row ${
                    isSelected ? 'cat-dd__row--selected' : ''
                  }`}
                >
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className="cat-dd__row-btn"
                    onClick={() => {
                      onSelectCategory(cat.name);
                      setIsOpen(false);
                    }}
                  >
                    <span className="cat-dd__row-left">
                      <span className="cat-dd__row-icon">
                        {getCategoryIcon(cat.name)}
                      </span>
                      <span>{cat.name}</span>
                    </span>
                    <span className="cat-dd__row-right">
                      <span className="cat-dd__count-badge">
                        {availableCountByCategory[cat.name] ?? 0}
                      </span>
                      {isSelected && (
                        <Check size={14} className="cat-dd__check" />
                      )}
                    </span>
                  </button>

                  {isEditMode && (
                    <div className="cat-dd__edit-actions">
                      <button
                        type="button"
                        onClick={() => {
                          setRenamingId(cat.id);
                          setRenamingText(cat.name);
                        }}
                        title="Edit category"
                        aria-label={`Edit ${cat.name}`}
                      >
                        <Pencil size={12} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteCategory(cat.id)}
                        title="Delete category"
                        aria-label={`Delete ${cat.name}`}
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {isEditMode && (
            <div className="cat-dd__footer">
              {!isAdding ? (
                <button
                  type="button"
                  className="cat-dd__add-btn"
                  onClick={() => setIsAdding(true)}
                >
                  <Plus size={14} />
                  <span>Add New Category</span>
                </button>
              ) : (
                <div className="cat-inline-add">
                  <input
                    type="text"
                    value={newCatName}
                    autoFocus
                    onChange={(e) => setNewCatName(e.target.value)}
                    placeholder="Category name..."
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleCreate();
                      if (e.key === 'Escape') setIsAdding(false);
                    }}
                  />
                  <button
                    type="button"
                    className="cat-inline-save"
                    onClick={handleCreate}
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    className="cat-inline-cancel"
                    onClick={() => {
                      setIsAdding(false);
                      setNewCatName('');
                    }}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
