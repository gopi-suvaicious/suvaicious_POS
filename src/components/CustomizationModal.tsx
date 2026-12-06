import React, { useEffect, useState } from 'react';
import { Check, Clock, Minus, Plus, X } from 'lucide-react';
import {
  MenuProduct,
  ProductAddOn,
  ProductVariant,
  SelectedCustomization,
} from '../types/pos';
import { FoodTypeMark } from './FoodTypeMark';

interface CustomizationModalProps {
  product: MenuProduct | null;
  onClose: () => void;
  onConfirmAdd: (
    product: MenuProduct,
    customization: SelectedCustomization,
    quantity: number,
  ) => void;
}

const QUICK_NOTES = [
  'Less Spicy',
  'Extra Spicy',
  'No Onion / Garlic',
  'Pack Separately',
];

export const CustomizationModal: React.FC<CustomizationModalProps> = ({
  product,
  onClose,
  onConfirmAdd,
}) => {
  const [selectedVariant, setSelectedVariant] = useState<
    ProductVariant | undefined
  >(undefined);
  const [selectedAddOns, setSelectedAddOns] = useState<ProductAddOn[]>([]);
  const [quantity, setQuantity] = useState<number>(1);
  const [note, setNote] = useState<string>('');

  useEffect(() => {
    if (!product) return;
    setSelectedVariant(
      product.variants && product.variants.length > 0
        ? product.variants[0]
        : undefined,
    );
    setSelectedAddOns([]);
    setQuantity(1);
    setNote('');
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const toggleAddOn = (addOn: ProductAddOn) => {
    setSelectedAddOns((prev) => {
      const exists = prev.some((item) => item.id === addOn.id);
      if (exists) {
        return prev.filter((item) => item.id !== addOn.id);
      }
      return [...prev, addOn];
    });
  };

  const variantDelta = selectedVariant ? selectedVariant.priceDelta : 0;
  const addOnsTotal = selectedAddOns.reduce((sum, item) => sum + item.price, 0);
  const unitTotal = product.price + variantDelta + addOnsTotal;
  const totalPrice = unitTotal * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirmAdd(
      product,
      {
        variant: selectedVariant,
        addOns: selectedAddOns,
        note: note.trim() ? note.trim() : undefined,
      },
      quantity,
    );
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-modal-title"
      onClick={onClose}
    >
      <div className="custom-modal" onClick={(e) => e.stopPropagation()}>
        <div className="custom-modal__header">
          <div className="custom-modal__item-summary">
            <img
              src={product.image}
              alt={product.name}
              className="custom-modal__thumb"
            />
            <div>
              <div className="custom-modal__badges">
                <FoodTypeMark type={product.foodType} size="sm" />
                <span className="custom-modal__code">{product.code}</span>
                <span className="custom-modal__prep">
                  <Clock size={12} /> {product.preparationTime} mins
                </span>
              </div>
              <h2 id="custom-modal-title" className="custom-modal__title">
                {product.name}
              </h2>
              <p className="custom-modal__desc">{product.description}</p>
            </div>
          </div>
          <button
            type="button"
            className="custom-modal__close"
            onClick={onClose}
            aria-label="Close customization modal"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="custom-modal__form">
          <div className="custom-modal__scroll">
            {product.variants && product.variants.length > 0 && (
              <section className="custom-section">
                <div className="custom-section__head">
                  <h3>Preparation / Portion</h3>
                  <span className="custom-section__req">Required</span>
                </div>
                <div className="variant-grid">
                  {product.variants.map((variant) => {
                    const isSelected = selectedVariant?.id === variant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        className={`variant-option ${
                          isSelected ? 'variant-option--selected' : ''
                        }`}
                        onClick={() => setSelectedVariant(variant)}
                      >
                        <div className="variant-option__left">
                          <span className="variant-radio">
                            {isSelected && <span className="variant-radio__dot" />}
                          </span>
                          <span className="variant-option__label">
                            {variant.label}
                          </span>
                        </div>
                        <span className="variant-option__price">
                          {variant.priceDelta === 0
                            ? 'Included'
                            : `+₹${variant.priceDelta}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            {product.addOns.length > 0 && (
              <section className="custom-section">
                <div className="custom-section__head">
                  <h3>Add-ons &amp; Extra Toppings</h3>
                  <span className="custom-section__opt">Optional</span>
                </div>
                <div className="addon-list">
                  {product.addOns.map((addOn) => {
                    const isChecked = selectedAddOns.some(
                      (item) => item.id === addOn.id,
                    );
                    return (
                      <button
                        key={addOn.id}
                        type="button"
                        className={`addon-row ${
                          isChecked ? 'addon-row--selected' : ''
                        }`}
                        onClick={() => toggleAddOn(addOn)}
                      >
                        <div className="addon-row__left">
                          <span
                            className={`addon-checkbox ${
                              isChecked ? 'addon-checkbox--checked' : ''
                            }`}
                          >
                            {isChecked && <Check size={12} strokeWidth={3} />}
                          </span>
                          {addOn.foodType && (
                            <FoodTypeMark type={addOn.foodType} size="sm" />
                          )}
                          <span className="addon-row__name">{addOn.name}</span>
                        </div>
                        <span className="addon-row__price">+₹{addOn.price}</span>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            <section className="custom-section">
              <div className="custom-section__head">
                <h3>Kitchen Instructions</h3>
                <span className="custom-section__opt">Optional</span>
              </div>
              <div className="quick-notes">
                {QUICK_NOTES.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className={`quick-note-chip ${
                      note === preset ? 'quick-note-chip--active' : ''
                    }`}
                    onClick={() => setNote((prev) => (prev === preset ? '' : preset))}
                  >
                    {preset}
                  </button>
                ))}
              </div>
              <input
                type="text"
                className="custom-note-input"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Add custom kitchen note (e.g. crisp roast, extra chutney)..."
                maxLength={80}
              />
            </section>
          </div>

          <div className="custom-modal__footer">
            <div className="modal-qty-stepper" aria-label="Item quantity">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>
            </div>

            <button type="submit" className="custom-modal__submit">
              <span>Add to Cart</span>
              <span>₹{totalPrice}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
