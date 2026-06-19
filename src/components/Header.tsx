"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingCart, Sparkles, LayoutDashboard, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import styles from "./Header.module.css";

export default function Header() {
  const { cartCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={`${styles.container} container`}>
        {/* Logo */}
        <Link href="/" className={styles.logo} onClick={closeMenu}>
          <Sparkles className={styles.sparkleIcon} />
          <span>Maddy Bears</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.nav}>
          <Link href="/" className={styles.navLink}>
            Home
          </Link>
          <Link href="/shop" className={styles.navLink}>
            Shop Magic
          </Link>
          <Link href="/admin" className={styles.navLinkAdmin}>
            <LayoutDashboard size={18} />
            <span>Admin</span>
          </Link>
        </nav>

        {/* Actions (Desktop & Mobile header) */}
        <div className={styles.actions}>
          <Link href="/cart" className={styles.cartBtn} onClick={closeMenu}>
            <ShoppingCart size={22} />
            {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
          </Link>

          {/* Hamburger Menu button */}
          <button onClick={toggleMenu} className={styles.menuBtn} aria-label="Toggle menu">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {menuOpen && (
        <div className={`${styles.mobileMenu} glass-card`}>
          <nav className={styles.mobileNav}>
            <Link href="/" className={styles.mobileNavLink} onClick={closeMenu}>
              Home Sweet Home
            </Link>
            <Link href="/shop" className={styles.mobileNavLink} onClick={closeMenu}>
              Shop Magical Toys
            </Link>
            <Link href="/admin" className={styles.mobileNavLinkAdmin} onClick={closeMenu}>
              <LayoutDashboard size={18} />
              <span>Admin Dashboard</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
