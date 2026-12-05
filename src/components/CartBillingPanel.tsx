import React from 'react';
import {
  Clock,
  CreditCard,
  Minus,
  Plus,
  Save,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { CartItem, DiscountType, OrderType } from '../types/pos';
import { FoodTypeMark } from './FoodTypeMark';

interface CartBillingPanelProps {
  items: CartItem[];
  orderType: OrderType;
  onChangeOrderType: (type: OrderType) => void;
  tableNo: string;
  onChangeTableNo: (value: string) => void;
  customerName: string;
  onChangeCustomerName: (value: string) => void;
  discountType: DiscountType;
  onChangeDiscountType: (type: DiscountType) => void;
  discountValue: number;
  onChangeDiscountValue: (value: number) => void;
  onIncrementItem: (cartItemKey: string) => void;
  onDecrementItem: (cartItemKey: string) => void;
  onRemoveItem: (cartItemKey: string) => void;
  onHoldOrder: () => void;
  onSaveOrder: () => void;
  onClearCart: () => void;
  onSendKot: () => void;
  onProceedToPayment: () => void;
  kotCount: number;
  isDrawerOpen?: boolean;
  onCloseDrawer?: () => void;
}

export const CartBillingPanel: React.FC<CartBillingPanelProps> = ({
  items,
  orderType: _orderType,
  onChangeOrderType: _onChangeOrderType,
  tableNo: _tableNo,
  onChangeTableNo: _onChangeTableNo,
  customerName: _customerName,
  onChangeCustomerName: _onChangeCustomerName,
  discountType,
  onChangeDiscountType,
  discountValue,
  onChangeDiscountValue,
  onIncrementItem,
  onDecrementItem,
  onRemoveItem,
  onHoldOrder,
  onSaveOrder,
  onClearCart,
  onSendKot: _onSendKot,
  onProceedToPayment,
  kotCount: _kotCount,
  isDrawerOpen = false,
  onCloseDrawer,
}) => {
  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  );
  const rawDiscount =
    discountType === 'percent'
      ? (subtotal * Math.min(100, Math.max(0, discountValue))) / 100
      : Math.max(0, discountValue);
  const discountAmount = Math.min(subtotal, +rawDiscount.toFixed(2));
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const gstAmount = +(taxableAmount * 0.05).toFixed(2);
  const grandTotal = Math.round(taxableAmount + gstAmount);

  return (
    <aside
      className={`cart-panel ${isDrawerOpen ? 'cart-panel--drawer-open' : ''}`}
      aria-label="Cart and Billing Panel"
    >
      <div className="cart-panel__header">
        <div>
          <div className="cart-panel__title-row">
            <h2 className="cart-panel__title">Billing Items</h2>
          </div>
          <p className="cart-panel__subtitle">
            {items.length === 0
              ? 'Tap dishes to add to bill'
              : `${items.reduce((s, i) => s + i.quantity, 0)} item(s) added`}
          </p>
        </div>
        {onCloseDrawer && (
          <button
            type="button"
            className="cart-drawer-close"
            onClick={onCloseDrawer}
            aria-label="Close cart"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <div className="cart-panel__items">
        {items.length === 0 ? (
          <div className="cart-empty">
            <div className="cart-empty__icon">
              <ShoppingBag size={26} />
            </div>
            <p className="cart-empty__title">No items in cart</p>
            <p className="cart-empty__desc">
              Tap dishes from the centre menu to start billing.
            </p>
          </div>
        ) : (
          items.map((item) => {
            const lineTotal = item.unitPrice * item.quantity;
            const customTags: string[] = [];
            if (item.customization.variant) {
              customTags.push(item.customization.variant.label);
            }
            item.customization.addOns.forEach((addOn) => {
              customTags.push(`+ ${addOn.name}`);
            });

            return (
              <div key={item.cartItemKey} className="cart-item">
                <div className="cart-item__top">
                  <div className="cart-item__name-wrap">
                    <FoodTypeMark type={item.product.foodType} size="sm" />
                    <div>
                      <div className="cart-item__name">{item.product.name}</div>
                      {customTags.length > 0 && (
                        <div className="cart-item__sub">
                          {customTags.join(' • ')}
                        </div>
                      )}
                      {item.customization.note && (
                        <div className="cart-item__note">
                          Note: {item.customization.note}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="cart-item__right">
                    <span className="cart-item__total">
                      ₹{lineTotal.toFixed(2)}
                    </span>
                    <span className="cart-item__unit">
                      ₹{item.unitPrice.toFixed(2)} ea
                    </span>
                  </div>
                </div>

                <div className="cart-item__controls">
                  <div className="qty-stepper">
                    <button
                      type="button"
                      onClick={() => onDecrementItem(item.cartItemKey)}
                      aria-label={`Decrease quantity of ${item.product.name}`}
                    >
                      <Minus size={13} />
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => onIncrementItem(item.cartItemKey)}
                      aria-label={`Increase quantity of ${item.product.name}`}
                    >
                      <Plus size={13} />
                    </button>
                  </div>

                  <button
                    type="button"
                    className="cart-item__remove"
                    onClick={() => onRemoveItem(item.cartItemKey)}
                    aria-label={`Remove ${item.product.name}`}
                    title="Remove item"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="cart-panel__footer">
        <div className="discount-row">
          <span>Order Discount</span>
          <div className="discount-controls">
            <select
              value={discountType}
              onChange={(e) =>
                onChangeDiscountType(e.target.value as DiscountType)
              }
              aria-label="Discount type"
            >
              <option value="percent">%</option>
              <option value="flat">₹</option>
            </select>
            <input
              type="number"
              min={0}
              max={discountType === 'percent' ? 100 : undefined}
              value={discountValue}
              onChange={(e) =>
                onChangeDiscountValue(Math.max(0, Number(e.target.value) || 0))
              }
              aria-label="Discount value"
            />
          </div>
        </div>

        <div className="bill-summary">
          <div className="bill-summary__row">
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>
          {discountAmount > 0 && (
            <div className="bill-summary__row">
              <span>Discount</span>
              <span>-₹{discountAmount.toFixed(2)}</span>
            </div>
          )}
          <div className="bill-summary__row">
            <span>GST Tax (5%)</span>
            <span>₹{gstAmount.toFixed(2)}</span>
          </div>
          <div className="bill-summary__divider" />
          <div className="bill-summary__total">
            <span>Grand Total</span>
            <span>₹{grandTotal.toFixed(2)}</span>
          </div>
        </div>

        <div className="cart-secondary-actions">
          <button
            type="button"
            className="cart-sec-btn"
            disabled={items.length === 0}
            onClick={onHoldOrder}
          >
            <Clock size={13} />
            <span>Hold</span>
          </button>
          <button
            type="button"
            className="cart-sec-btn"
            disabled={items.length === 0}
            onClick={onSaveOrder}
          >
            <Save size={13} />
            <span>Save</span>
          </button>
          <button
            type="button"
            className="cart-sec-btn cart-sec-btn--danger"
            disabled={items.length === 0}
            onClick={onClearCart}
          >
            <Trash2 size={13} />
            <span>Clear</span>
          </button>
        </div>

        <div className="cart-actions cart-actions--single">
          <button
            type="button"
            className="cart-actions__settle"
            disabled={items.length === 0}
            onClick={onProceedToPayment}
          >
            <CreditCard size={15} />
            <span>Proceed to Payment</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
