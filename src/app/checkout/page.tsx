"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { ArrowLeft, Sparkles, Heart, CreditCard, ShoppingBag, ShieldCheck } from "lucide-react";
import styles from "./page.module.css";

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customerName: formData.name,
          customerEmail: formData.email,
          customerAddress: formData.address,
          customerPhone: formData.phone,
          items: cart.map((item) => ({
            id: item.id,
            quantity: item.quantity,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setPlacedOrderId(data.orderId);
      setSuccess(true);
      clearCart();
    } catch (err: any) {
      setError(err.message || "Failed to place order.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className={styles.wrapper}>
        <div className={`${styles.successCard} glass-card container`}>
          <div className={styles.successIcon}>🎉</div>
          <h1 className={styles.successTitle}>Yay! Order Placed!</h1>
          <p className={styles.successText}>
            Thank you, beautiful! Your order has been registered in our fairy system.
          </p>
          <div className={styles.orderIdBadge}>
            Order ID: <span>{placedOrderId}</span>
          </div>
          <p className={styles.successSubtext}>
            We are wrapping your plush friends in pink ribbons and loading them with sparkles! Keep an eye on your email for delivery updates.
          </p>
          <Link href="/shop" className="btn btn-primary" style={{ marginTop: "12px" }}>
            Go Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <div className="container">
        {/* Back Link */}
        <Link href="/cart" className={styles.backLink}>
          <ArrowLeft size={18} />
          <span>Back to Cart</span>
        </Link>

        <h1 className={styles.pageTitle}>Magical Checkout 🧸</h1>

        {cart.length > 0 ? (
          <div className={styles.grid}>
            {/* Left: Billing Form */}
            <div className={styles.formColumn}>
              <form onSubmit={handleSubmit} className={`${styles.formCard} glass-card`}>
                <h3>Delivery Details</h3>

                {error && <div className={styles.errorMessage}>{error}</div>}

                <div className={styles.inputGroup}>
                  <label htmlFor="name">Princess Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    className={styles.input}
                  />
                </div>

                <div className={styles.inputGroup}>
                  <label htmlFor="email">Fairy Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className={styles.input}
                  />
                </div>

                <div className={styles.inputGroup}>
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="Enter phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    className={styles.input}
                  />
                </div>

                <div className={styles.inputGroup}>
                  <label htmlFor="address">Delivery Castle Address</label>
                  <textarea
                    id="address"
                    name="address"
                    required
                    rows={4}
                    placeholder="Street, City, State, ZIP code"
                    value={formData.address}
                    onChange={handleChange}
                    className={styles.textarea}
                  />
                </div>

                <div className={styles.paymentNote}>
                  <CreditCard size={18} className={styles.cardIcon} />
                  <span>Payment Method: <strong>Cash on Delivery (Fairy Cash)</strong></span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary"
                  style={{ width: "100%", marginTop: "12px", gap: "10px" }}
                >
                  <Sparkles size={18} />
                  <span>{loading ? "Processing Magic..." : "Adopt Friends Now"}</span>
                </button>
              </form>
            </div>

            {/* Right: Summary */}
            <div className={styles.summaryColumn}>
              <div className={`${styles.summaryCard} glass-card`}>
                <h3>Items In Order</h3>

                <div className={styles.itemsList}>
                  {cart.map((item) => (
                    <div key={item.id} className={styles.itemRow}>
                      <span>
                        {item.name} <strong className={styles.qty}>x{item.quantity}</strong>
                      </span>
                      <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className={styles.divider}></div>

                <div className={styles.summaryRow}>
                  <span>Subtotal</span>
                  <span>₹{cartTotal.toFixed(2)}</span>
                </div>

                <div className={styles.summaryRow}>
                  <span>Fairy Post</span>
                  <span className={styles.freeShipping}>FREE</span>
                </div>

                <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                  <span>Grand Total</span>
                  <span>₹{cartTotal.toFixed(2)}</span>
                </div>

                <div className={styles.guarantee}>
                  <ShieldCheck size={16} />
                  <span>100% Cuddle Guaranteed</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className={`${styles.emptyState} glass-card`}>
            <ShoppingBag size={48} className={styles.emptyIcon} />
            <h3>No friends to adopt</h3>
            <p>Your cart is empty. Go back and select some beautiful toys first!</p>
            <Link href="/shop" className="btn btn-primary" style={{ marginTop: "16px" }}>
              Go to Shop
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
