"use client";

import Link from "next/link";
import Image from "next/image";
import { Star, ShoppingCart, Heart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import styles from "./ProductCard.module.css";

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

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <div className={`${styles.card} glass-card`}>
      <Link href={`/product/${product.id}`} className={styles.imageLink}>
        <div className={styles.imageContainer}>
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 300px"
            className={styles.image}
            priority={false}
          />
          <span
            className={`${styles.badge} badge ${
              product.category === "teddy-bears" ? "badge-pink" : "badge-lavender"
            }`}
          >
            {product.category === "teddy-bears" ? "Teddy Bear" : "Baby Doll"}
          </span>
        </div>
      </Link>

      <div className={styles.content}>
        <div className={styles.rating}>
          <Star className={styles.starIcon} size={16} />
          <span>{product.rating.toFixed(1)}</span>
        </div>

        <Link href={`/product/${product.id}`}>
          <h3 className={styles.title}>{product.name}</h3>
        </Link>

        <p className={styles.description}>{product.description}</p>

        <div className={styles.footer}>
          <span className={styles.price}>₹{product.price.toFixed(2)}</span>
          <button
            onClick={() => addToCart(product)}
            className={`${styles.addBtn} btn btn-primary`}
            disabled={product.stock <= 0}
          >
            <ShoppingCart size={18} />
            <span>{product.stock > 0 ? "Add to Cart" : "Out of Stock"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
