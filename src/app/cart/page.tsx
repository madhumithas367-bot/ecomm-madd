"use client";

import Link from "next/link";
import Image from "next/image";
import { Trash2, ShoppingBag, Plus, Minus, ArrowRight, Heart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import styles from "./page.module.css";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();

  return (
    <div className={styles.wrapper}>
      <div className="container">
        <h1 className={styles.pageTitle}>My Dream Cart 🎀</h1>

        {cart.length > 0 ? (
          <div className={styles.grid}>
            {/* Left Column: Items */}
            <div className={styles.itemsColumn}>
              <div className={`${styles.itemsContainer} glass-card`}>
                <div className={styles.itemsHeader}>
                  <span>Item Details</span>
                  <span className={styles.headerQty}>Quantity</span>
                  <span className={styles.headerPrice}>Price</span>
                </div>

                {cart.map((item) => (
                  <div key={item.id} className={styles.cartItem}>
                    {/* Item Info */}
                    <div className={styles.itemInfo}>
                      <div className={styles.imgWrapper}>
                        <Image
                          src={item.imageUrl}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className={styles.itemImg}
                        />
                      </div>
                      <div>
                        <h3 className={styles.itemName}>
                          <Link href={`/product/${item.id}`}>{item.name}</Link>
                        </h3>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className={styles.removeBtn}
                        >
                          <Trash2 size={16} />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>

                    {/* Qty Controls */}
                    <div className={styles.qtyBox}>
                      <div className={styles.qtySelector}>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className={styles.qtyBtn}
                        >
                          <Minus size={14} />
                        </button>
                        <span className={styles.qtyVal}>{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className={styles.qtyBtn}
                          disabled={item.quantity >= item.stock}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      {item.quantity >= item.stock && (
                        <span className={styles.limitAlert}>Max limit reached</span>
                      )}
                    </div>

                    {/* Item Total Price */}
                    <div className={styles.priceBox}>
                      <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.actionsLine}>
                <button onClick={clearCart} className={`${styles.clearBtn} btn btn-secondary`}>
                  Empty Cart
                </button>
                <Link href="/shop" className={`${styles.continueBtn} btn btn-secondary`}>
                  Continue Shopping
                </Link>
              </div>
            </div>

            {/* Right Column: Summary Card */}
            <div className={styles.summaryColumn}>
              <div className={`${styles.summaryCard} glass-card`}>
                <h3>Order Summary</h3>

                <div className={styles.summaryLine}>
                  <span>Subtotal</span>
                  <span>₹{cartTotal.toFixed(2)}</span>
                </div>

                <div className={styles.summaryLine}>
                  <span>Magical Shipping</span>
                  <span className={styles.freeShipping}>FREE</span>
                </div>

                <div className={`${styles.summaryLine} ${styles.totalLine}`}>
                  <span>Total</span>
                  <span>₹{cartTotal.toFixed(2)}</span>
                </div>

                <Link href="/checkout" className="btn btn-primary" style={{ width: "100%", gap: "10px", marginTop: "12px" }}>
                  <span>Proceed to Checkout</span>
                  <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </div>
        ) : (
          /* Empty Cart State */
          <div className={`${styles.emptyCart} glass-card`}>
            <ShoppingBag size={64} className={styles.emptyIcon} />
            <h2>Your Cart is Empty</h2>
            <p>You haven&apos;t adopted any fluffy teddy bears or cute baby dolls yet!</p>
            <Link href="/shop" className="btn btn-primary">
              Adopt a Toy Friend Now
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
