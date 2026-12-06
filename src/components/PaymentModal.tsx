import React, { useEffect, useState } from 'react';
import {
  Banknote,
  CheckCircle2,
  CreditCard,
  Printer,
  Smartphone,
  Split,
  X,
} from 'lucide-react';
import { CartItem, OrderType, PaymentMethod } from '../types/pos';

interface PaymentModalProps {
  isOpen: boolean;
  items: CartItem[];
  orderType: OrderType;
  tableNo: string;
  customerName: string;
  subtotal: number;
  discountAmount: number;
  gstAmount: number;
  grandTotal: number;
  onClose: () => void;
  onCompletePayment: (
    method: PaymentMethod,
    amountReceived: number,
    changeDue: number,
  ) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  items,
  orderType,
  tableNo,
  customerName,
  subtotal,
  discountAmount,
  gstAmount,
  grandTotal,
  onClose,
  onCompletePayment,
}) => {
  const [method, setMethod] = useState<PaymentMethod>('Cash');
  const [amountReceived, setAmountReceived] = useState<string>(
    String(grandTotal),
  );
  const [splitCash, setSplitCash] = useState<string>(
    String(Math.floor(grandTotal / 2)),
  );
  const [splitDigital, setSplitDigital] = useState<string>(
    String(grandTotal - Math.floor(grandTotal / 2)),
  );
  const [billGenerated, setBillGenerated] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen) {
      setMethod('Cash');
      setAmountReceived(String(grandTotal));
      const half = Math.floor(grandTotal / 2);
      setSplitCash(String(half));
      setSplitDigital(String(grandTotal - half));
      setBillGenerated(false);
    }
  }, [isOpen, grandTotal]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const numericReceived =
    method === 'Split'
      ? (Number(splitCash) || 0) + (Number(splitDigital) || 0)
      : method === 'Cash'
        ? Number(amountReceived) || 0
        : grandTotal;

  const balanceOrChange = numericReceived - grandTotal;
  const canConfirm = numericReceived >= grandTotal && grandTotal > 0;

  const handleGenerateBill = () => {
    if (!canConfirm) return;
    setBillGenerated(true);
  };

  const handleFinishAndPrint = () => {
    window.print();
    onCompletePayment(method, numericReceived, Math.max(0, balanceOrChange));
  };

  const handleFinishOnly = () => {
    onCompletePayment(method, numericReceived, Math.max(0, balanceOrChange));
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-modal-title"
      onClick={onClose}
    >
      <div
        className="custom-modal payment-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="custom-modal__header">
          <div>
            <h2 id="payment-modal-title" className="custom-modal__title">
              {billGenerated ? 'Final Bill & Receipt' : 'Settle Payment'}
            </h2>
            <p className="custom-modal__desc">
              {orderType}
              {orderType === 'Dine-In' && tableNo ? ` • ${tableNo}` : ''}
              {customerName ? ` • ${customerName}` : ''}
            </p>
          </div>
          <button
            type="button"
            className="custom-modal__close"
            onClick={onClose}
            aria-label="Close payment modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="custom-modal__scroll">
          {!billGenerated ? (
            <>
              <div className="payment-total-banner">
                <span>Payable Grand Total</span>
                <strong>₹{grandTotal.toFixed(2)}</strong>
              </div>

              <section className="custom-section">
                <div className="custom-section__head">
                  <h3>Payment Method</h3>
                </div>
                <div className="payment-method-grid">
                  {(
                    [
                      { id: 'Cash', icon: <Banknote size={16} /> },
                      { id: 'UPI', icon: <Smartphone size={16} /> },
                      { id: 'Card', icon: <CreditCard size={16} /> },
                      { id: 'Split', icon: <Split size={16} /> },
                    ] as { id: PaymentMethod; icon: React.ReactNode }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`payment-method-card ${
                        method === opt.id ? 'payment-method-card--active' : ''
                      }`}
                      onClick={() => setMethod(opt.id)}
                    >
                      {opt.icon}
                      <span>{opt.id}</span>
                    </button>
                  ))}
                </div>
              </section>

              {method === 'Cash' && (
                <section className="custom-section">
                  <div className="custom-section__head">
                    <h3>Amount Received (₹)</h3>
                  </div>
                  <input
                    type="number"
                    min={0}
                    className="payment-amount-input"
                    value={amountReceived}
                    onChange={(e) => setAmountReceived(e.target.value)}
                  />
                  <div className="quick-cash-row">
                    {[grandTotal, 500, 1000, 2000].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        className="quick-note-chip"
                        onClick={() => setAmountReceived(String(amt))}
                      >
                        {amt === grandTotal ? 'Exact' : `₹${amt}`}
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {method === 'Split' && (
                <section className="custom-section">
                  <div className="custom-section__head">
                    <h3>Split Payment Breakdown (₹)</h3>
                  </div>
                  <div className="split-inputs">
                    <label className="split-field">
                      <span>Cash (₹)</span>
                      <input
                        type="number"
                        min={0}
                        value={splitCash}
                        onChange={(e) => setSplitCash(e.target.value)}
                      />
                    </label>
                    <label className="split-field">
                      <span>UPI / Card (₹)</span>
                      <input
                        type="number"
                        min={0}
                        value={splitDigital}
                        onChange={(e) => setSplitDigital(e.target.value)}
                      />
                    </label>
                  </div>
                </section>
              )}

              <div className="payment-balance-box">
                <div className="payment-balance-row">
                  <span>Amount Received</span>
                  <strong>₹{numericReceived.toFixed(2)}</strong>
                </div>
                <div className="payment-balance-row">
                  <span>{balanceOrChange >= 0 ? 'Change / Balance' : 'Shortfall'}</span>
                  <strong
                    className={
                      balanceOrChange >= 0 ? 'text-veg' : 'text-danger'
                    }
                  >
                    ₹{Math.abs(balanceOrChange).toFixed(2)}
                  </strong>
                </div>
              </div>
            </>
          ) : (
            <div className="receipt-preview">
              <div className="receipt-preview__head">
                <strong>Suvaicious Bistro — Tax Invoice</strong>
                <span>
                  {orderType}
                  {orderType === 'Dine-In' && tableNo ? ` • ${tableNo}` : ''}
                </span>
              </div>
              <div className="receipt-preview__items">
                {items.map((item) => (
                  <div key={item.cartItemKey} className="receipt-line">
                    <span>
                      {item.quantity} × {item.product.name}
                    </span>
                    <span>₹{(item.unitPrice * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="receipt-preview__totals">
                <div className="receipt-line">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="receipt-line">
                    <span>Discount</span>
                    <span>-₹{discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="receipt-line">
                  <span>GST (5%)</span>
                  <span>₹{gstAmount.toFixed(2)}</span>
                </div>
                <div className="receipt-line receipt-line--bold">
                  <span>Grand Total ({method})</span>
                  <span>₹{grandTotal.toFixed(2)}</span>
                </div>
                {balanceOrChange > 0 && (
                  <div className="receipt-line">
                    <span>Change Returned</span>
                    <span>₹{balanceOrChange.toFixed(2)}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="custom-modal__footer">
          {!billGenerated ? (
            <button
              type="button"
              className="custom-modal__submit"
              disabled={!canConfirm}
              onClick={handleGenerateBill}
            >
              <span>Generate Final Bill</span>
              <span>₹{grandTotal.toFixed(2)}</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                className="cart-actions__kot"
                onClick={handleFinishOnly}
              >
                <CheckCircle2 size={15} />
                <span>Done</span>
              </button>
              <button
                type="button"
                className="custom-modal__submit"
                onClick={handleFinishAndPrint}
              >
                <span>Print Receipt &amp; Close</span>
                <Printer size={16} />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
