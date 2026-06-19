"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, ShoppingCart, Heart, ShieldCheck, Truck, RotateCcw, ArrowLeft } from "lucide-react";
import { useCart } from "@/context/CartContext";
import styles from "./ProductDetailView.module.css";

interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  description: string;
  category: string;
  stock: number;
  rating: number;
}

export default function ProductDetailView({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleIncrement = () => {
    setQuantity((prev) => Math.min(prev + 1, product.stock));
  };

  const handleDecrement = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  return (
    <div>
      {/* Back button */}
      <Link href="/shop" className={styles.backBtn}>
        <ArrowLeft size={18} />
        <span>Back to Toy Shop</span>
      </Link>

      <div className={`${styles.grid} glass-card`}>
        {/* Left Column: Image */}
        <div className={styles.imageColumn}>
          <div className={styles.imageWrapper}>
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 500px"
              className={styles.image}
              priority
            />
          </div>
        </div>

        {/* Right Column: Text & Interaction */}
        <div className={styles.contentColumn}>
          <span
            className={`${styles.badge} badge ${
              product.category === "teddy-bears" ? "badge-pink" : "badge-lavender"
            }`}
          >
            {product.category === "teddy-bears" ? "Teddy Bear 🧸" : "Baby Doll 🎀"}
          </span>

          <h1 className={styles.title}>{product.name}</h1>

          {/* Rating */}
          <div className={styles.ratingBox}>
            <div className={styles.stars}>
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className={
                    i < Math.floor(product.rating)
                      ? styles.starFilled
                      : styles.starEmpty
                  }
                />
              ))}
            </div>
            <span className={styles.ratingText}>
              {product.rating.toFixed(1)} / 5.0 Rating
            </span>
          </div>

          {/* Price */}
          <div className={styles.price}>₹{product.price.toFixed(2)}</div>

          {/* Description */}
          <p className={styles.description}>{product.description}</p>

          {/* Stock Availability */}
          <div className={styles.stockLine}>
            <span>Availability:</span>
            {product.stock > 0 ? (
              <span className={styles.inStock}>In Stock ({product.stock} left)</span>
            ) : (
              <span className={styles.outOfStock}>Sold Out</span>
            )}
          </div>

          {/* Quantity and Cart */}
          {product.stock > 0 && (
            <div className={styles.purchaseBox}>
              <div className={styles.qtyContainer}>
                <button onClick={handleDecrement} className={styles.qtyBtn}>
                  -
                </button>
                <span className={styles.qtyValue}>{quantity}</span>
                <button onClick={handleIncrement} className={styles.qtyBtn}>
                  +
                </button>
              </div>

              <button
                onClick={() => addToCart(product, quantity)}
                className="btn btn-primary"
                style={{ flex: 1, gap: "10px" }}
              >
                <ShoppingCart size={20} />
                <span>Adopt this Friend</span>
              </button>
            </div>
          )}

          {/* Extra features badges */}
          <div className={styles.featuresList}>
            <div className={styles.featureItem}>
              <ShieldCheck className={styles.featureIcon} size={20} />
              <div>
                <h5>Baby Safe Materials</h5>
                <p>Hypoallergenic organic cotton fabric</p>
              </div>
            </div>

            <div className={styles.featureItem}>
              <Truck className={styles.featureIcon} size={20} />
              <div>
                <h5>Magical Ribbon Wrapping</h5>
                <p>Packaged with care in a lovely custom box</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
