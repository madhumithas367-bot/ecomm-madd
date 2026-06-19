"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Search, Heart, Sparkles, SlidersHorizontal } from "lucide-react";
import ProductCard from "./ProductCard";
import styles from "./ShopCatalog.module.css";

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

export default function ShopCatalog({ initialProducts }: { initialProducts: Product[] }) {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState("default");

  // Sync category state with search parameter
  useEffect(() => {
    const catParam = searchParams.get("category");
    if (catParam) {
      setCategory(catParam);
    }
  }, [searchParams]);

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...initialProducts];

    // Filter by Search
    if (search.trim() !== "") {
      const q = search.toLowerCase();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      );
    }

    // Filter by Category
    if (category !== "all") {
      result = result.filter((p) => p.category === category);
    }

    // Sort
    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [initialProducts, search, category, sortBy]);

  return (
    <div>
      {/* Title */}
      <div className={styles.header}>
        <div className={styles.titleLine}>
          <Sparkles className={styles.sparkle} />
          <h1>The Magical Toy Chest</h1>
        </div>
        <p>Explore our selection of adorable plush friends and sweet dolls.</p>
      </div>

      {/* Filter Toolbar */}
      <div className={`${styles.toolbar} glass-card`}>
        {/* Search */}
        <div className={styles.searchBox}>
          <Search size={18} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search for cozy friends..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        {/* Category Filter */}
        <div className={styles.filterGroup}>
          <button
            onClick={() => setCategory("all")}
            className={`${styles.filterBtn} ${category === "all" ? styles.active : ""}`}
          >
            All Toys
          </button>
          <button
            onClick={() => setCategory("teddy-bears")}
            className={`${styles.filterBtn} ${category === "teddy-bears" ? styles.active : ""}`}
          >
            Teddy Bears 🧸
          </button>
          <button
            onClick={() => setCategory("baby-dolls")}
            className={`${styles.filterBtn} ${category === "baby-dolls" ? styles.active : ""}`}
          >
            Baby Dolls 🎀
          </button>
        </div>

        {/* Sort Select */}
        <div className={styles.sortBox}>
          <SlidersHorizontal size={16} />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className={styles.sortSelect}
          >
            <option value="default">Featured Sorting</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Results grid */}
      {filteredAndSortedProducts.length > 0 ? (
        <div className="grid-cols-4">
          {filteredAndSortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className={`${styles.emptyState} glass-card`}>
          <Heart size={48} className={styles.emptyIcon} />
          <h3>No Magical Toys Found</h3>
          <p>Try searching for something else or clearing your filters!</p>
          <button
            onClick={() => {
              setSearch("");
              setCategory("all");
              setSortBy("default");
            }}
            className="btn btn-primary"
            style={{ marginTop: "16px" }}
          >
            Show All Toys
          </button>
        </div>
      )}
    </div>
  );
}
