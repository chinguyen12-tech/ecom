"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import CheckoutStepper from "@/components/checkout/CheckoutStepper";
import { useCart } from "@/context/CartContext";
import { useOrders, type PaymentMethod, type ShippingInfo } from "@/context/OrderContext";
import { formatVND } from "@/lib/format";

type Step = 1 | 2 | 3 | 4;

const inputClass =
  "rounded-md border border-[var(--border-default)] px-3 py-2 [font:var(--t-body-default-regular)] focus:border-[var(--color-primary)] focus:outline-none";
const errorClass = "mt-1 [font:var(--t-description-xs-regular)] text-[var(--red-03)]";

const emptyShipping: ShippingInfo = { fullName: "", phone: "", address: "", city: "" };

interface CardDetails {
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
}

const emptyCard: CardDetails = { cardName: "", cardNumber: "", expiry: "", cvv: "" };

const paymentOptions: { id: PaymentMethod; label: string; description: string }[] = [
  { id: "cod", label: "Cash on Delivery", description: "Pay in cash when your order arrives" },
  { id: "credit-card", label: "Credit / Debit Card", description: "Pay securely online" },
  { id: "bank-transfer", label: "Bank Transfer", description: "Transfer directly to our bank account" },
];

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const { addOrder } = useOrders();

  const [activeStep, setActiveStep] = useState<Step>(1);

  const [shipping, setShipping] = useState<ShippingInfo>(emptyShipping);
  const [shippingErrors, setShippingErrors] = useState<Partial<Record<keyof ShippingInfo, string>>>({});

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [card, setCard] = useState<CardDetails>(emptyCard);
  const [cardErrors, setCardErrors] = useState<Partial<Record<keyof CardDetails, string>>>({});

  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);
  const [confirmedTotal, setConfirmedTotal] = useState(0);

  // isPlacingOrder drives the button's visual disabled/loading state; the ref is
  // the actual re-entrancy guard, checked synchronously so a second click event
  // fired before the disabled state re-renders still can't create a duplicate order.
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const hasPlacedOrderRef = useRef(false);

  function updateShippingField(field: keyof ShippingInfo, value: string) {
    setShipping((prev) => ({ ...prev, [field]: value }));
  }

  function validateShipping(): boolean {
    const errors: Partial<Record<keyof ShippingInfo, string>> = {};
    if (!shipping.fullName.trim()) errors.fullName = "Full name is required.";
    if (!shipping.phone.trim()) errors.phone = "Phone number is required.";
    else if (!/^[0-9+\s-]{8,15}$/.test(shipping.phone.trim())) {
      errors.phone = "Enter a valid phone number.";
    }
    if (!shipping.address.trim()) errors.address = "Street address is required.";
    if (!shipping.city.trim()) errors.city = "City is required.";
    setShippingErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function handleShippingSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (validateShipping()) {
      setActiveStep(3);
    }
  }

  function updateCardField(field: keyof CardDetails, value: string) {
    setCard((prev) => ({ ...prev, [field]: value }));
  }

  function validatePayment(): boolean {
    if (paymentMethod !== "credit-card") return true;

    const errors: Partial<Record<keyof CardDetails, string>> = {};
    if (!card.cardName.trim()) errors.cardName = "Name on card is required.";
    if (!/^[0-9\s]{13,19}$/.test(card.cardNumber.trim())) {
      errors.cardNumber = "Enter a valid card number.";
    }
    if (!/^(0[1-9]|1[0-2])\/[0-9]{2}$/.test(card.expiry.trim())) {
      errors.expiry = "Use MM/YY format.";
    }
    if (!/^[0-9]{3,4}$/.test(card.cvv.trim())) {
      errors.cvv = "Enter a valid CVV.";
    }
    setCardErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handlePaymentSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (hasPlacedOrderRef.current) return;
    if (!validatePayment()) return;

    hasPlacedOrderRef.current = true;
    setIsPlacingOrder(true);

    const order = await addOrder({ items, total: subtotal, shipping, paymentMethod });
    setConfirmedOrderId(order.id);
    setConfirmedTotal(order.total);
    clearCart();
    setActiveStep(4);
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-8 [font:var(--t-headline-default-bold)]">Checkout</h1>
      <CheckoutStepper activeStep={activeStep} />

      <div className="mt-10">
        {activeStep === 1 && (
          <section>
            <h2 className="mb-4 [font:var(--t-header-m-bold)]">Review Your Cart</h2>
            {items.length === 0 ? (
              <p className="[font:var(--t-body-default-regular)] text-[var(--text-hint)]">
                Your cart is empty.{" "}
                <Link href="/products" className="underline">
                  Continue shopping
                </Link>
                .
              </p>
            ) : (
              <>
                <ul className="divide-y divide-[var(--border-default)] rounded-lg border border-[var(--border-default)]">
                  {items.map((item) => (
                    <li key={item.id} className="flex items-center justify-between p-4 [font:var(--t-body-default-regular)]">
                      <span>
                        {item.name} <span className="text-[var(--text-hint)]">x{item.quantity}</span>
                      </span>
                      <span className="[font:var(--t-action-s-bold)]">{formatVND(item.price * item.quantity)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex items-center justify-between [font:var(--t-headline-default-bold)]">
                  <span>Subtotal</span>
                  <span>{formatVND(subtotal)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveStep(2)}
                  className="mt-6 w-full rounded-md bg-[var(--color-primary)] py-3 [font:var(--t-action-default-bold)] text-white hover:bg-[var(--color-primary-hover)]"
                >
                  Proceed to Shipping
                </button>
              </>
            )}
          </section>
        )}

        {activeStep === 2 && (
          <section>
            <h2 className="mb-4 [font:var(--t-header-m-bold)]">Shipping Information</h2>
            <form onSubmit={handleShippingSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <input
                    placeholder="Full Name"
                    value={shipping.fullName}
                    onChange={(event) => updateShippingField("fullName", event.target.value)}
                    className={`w-full ${inputClass} ${shippingErrors.fullName ? "border-[var(--red-03)]" : ""}`}
                  />
                  {shippingErrors.fullName && <p className={errorClass}>{shippingErrors.fullName}</p>}
                </div>
                <div>
                  <input
                    placeholder="Phone Number"
                    value={shipping.phone}
                    onChange={(event) => updateShippingField("phone", event.target.value)}
                    className={`w-full ${inputClass} ${shippingErrors.phone ? "border-[var(--red-03)]" : ""}`}
                  />
                  {shippingErrors.phone && <p className={errorClass}>{shippingErrors.phone}</p>}
                </div>
              </div>
              <div>
                <input
                  placeholder="Street Address"
                  value={shipping.address}
                  onChange={(event) => updateShippingField("address", event.target.value)}
                  className={`w-full ${inputClass} ${shippingErrors.address ? "border-[var(--red-03)]" : ""}`}
                />
                {shippingErrors.address && <p className={errorClass}>{shippingErrors.address}</p>}
              </div>
              <div>
                <input
                  placeholder="City"
                  value={shipping.city}
                  onChange={(event) => updateShippingField("city", event.target.value)}
                  className={`w-full ${inputClass} ${shippingErrors.city ? "border-[var(--red-03)]" : ""}`}
                />
                {shippingErrors.city && <p className={errorClass}>{shippingErrors.city}</p>}
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveStep(1)}
                  className="flex-1 rounded-md border border-[var(--border-default)] py-3 [font:var(--t-action-default-bold)] text-[var(--text-default)] hover:bg-[var(--bg-pressed)]"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-md bg-[var(--color-primary)] py-3 [font:var(--t-action-default-bold)] text-white hover:bg-[var(--color-primary-hover)]"
                >
                  Continue to Payment
                </button>
              </div>
            </form>
          </section>
        )}

        {activeStep === 3 && (
          <section>
            <h2 className="mb-4 [font:var(--t-header-m-bold)]">Payment Details</h2>
            <form onSubmit={handlePaymentSubmit} noValidate className="space-y-4">
              <div className="space-y-2">
                {paymentOptions.map((option) => (
                  <label
                    key={option.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-md border p-3 ${
                      paymentMethod === option.id
                        ? "border-[var(--color-primary)] bg-[var(--bg-default)]"
                        : "border-[var(--border-default)] hover:bg-[var(--bg-pressed)]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      className="mt-1"
                      checked={paymentMethod === option.id}
                      onChange={() => setPaymentMethod(option.id)}
                    />
                    <span>
                      <span className="block [font:var(--t-label-default-medium)] text-[var(--text-default)]">{option.label}</span>
                      <span className="block [font:var(--t-description-default-regular)] text-[var(--text-hint)]">{option.description}</span>
                    </span>
                  </label>
                ))}
              </div>

              {paymentMethod === "credit-card" && (
                <div className="space-y-4 rounded-md border border-[var(--border-default)] p-4">
                  <div>
                    <input
                      placeholder="Name on Card"
                      value={card.cardName}
                      onChange={(event) => updateCardField("cardName", event.target.value)}
                      className={`w-full ${inputClass} ${cardErrors.cardName ? "border-[var(--red-03)]" : ""}`}
                    />
                    {cardErrors.cardName && <p className={errorClass}>{cardErrors.cardName}</p>}
                  </div>
                  <div>
                    <input
                      placeholder="Card Number"
                      inputMode="numeric"
                      value={card.cardNumber}
                      onChange={(event) => updateCardField("cardNumber", event.target.value)}
                      className={`w-full ${inputClass} ${cardErrors.cardNumber ? "border-[var(--red-03)]" : ""}`}
                    />
                    {cardErrors.cardNumber && <p className={errorClass}>{cardErrors.cardNumber}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <input
                        placeholder="MM/YY"
                        value={card.expiry}
                        onChange={(event) => updateCardField("expiry", event.target.value)}
                        className={`w-full ${inputClass} ${cardErrors.expiry ? "border-[var(--red-03)]" : ""}`}
                      />
                      {cardErrors.expiry && <p className={errorClass}>{cardErrors.expiry}</p>}
                    </div>
                    <div>
                      <input
                        placeholder="CVV"
                        inputMode="numeric"
                        value={card.cvv}
                        onChange={(event) => updateCardField("cvv", event.target.value)}
                        className={`w-full ${inputClass} ${cardErrors.cvv ? "border-[var(--red-03)]" : ""}`}
                      />
                      {cardErrors.cvv && <p className={errorClass}>{cardErrors.cvv}</p>}
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === "bank-transfer" && (
                <p className="rounded-md border border-[var(--border-default)] bg-[var(--bg-default)] p-4 [font:var(--t-description-default-regular)] text-[var(--text-secondary)]">
                  Transfer the order total to Account 0123 4567 890 (ShopNow Bank). Your order will
                  ship once payment is confirmed.
                </p>
              )}

              <div className="flex items-center justify-between border-t border-[var(--border-default)] pt-4 [font:var(--t-headline-default-bold)]">
                <span>Total</span>
                <span>{formatVND(subtotal)}</span>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveStep(2)}
                  disabled={isPlacingOrder}
                  className="flex-1 rounded-md border border-[var(--border-default)] py-3 [font:var(--t-action-default-bold)] text-[var(--text-default)] hover:bg-[var(--bg-pressed)] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isPlacingOrder}
                  className="flex-1 rounded-md bg-[var(--color-primary)] py-3 [font:var(--t-action-default-bold)] text-white hover:bg-[var(--color-primary-hover)] disabled:cursor-not-allowed disabled:bg-[var(--bg-disable)]"
                >
                  {isPlacingOrder ? "Placing Order..." : "Place Order"}
                </button>
              </div>
            </form>
          </section>
        )}

        {activeStep === 4 && (
          <section className="flex flex-col items-center py-10 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--green-08)] text-[var(--green-03)]">
              <CheckCircle2 size={32} />
            </div>
            <h2 className="mt-4 [font:var(--t-headline-default-bold)]">Order Confirmed!</h2>
            <p className="mt-2 [font:var(--t-body-default-regular)] text-[var(--text-hint)]">
              Thank you for your purchase. Order #{confirmedOrderId} totaling{" "}
              {formatVND(confirmedTotal)} has been placed.
            </p>
            <div className="mt-6 flex gap-3">
              <Link
                href={confirmedOrderId ? `/profile/orders/${confirmedOrderId}` : "/profile/orders"}
                className="rounded-md bg-[var(--color-primary)] px-6 py-3 [font:var(--t-action-default-bold)] text-white hover:bg-[var(--color-primary-hover)]"
              >
                View My Orders
              </Link>
              <Link
                href="/products"
                className="rounded-md border border-[var(--border-default)] px-6 py-3 [font:var(--t-action-default-bold)] text-[var(--text-default)] hover:bg-[var(--bg-pressed)]"
              >
                Continue Shopping
              </Link>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
