"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LayoutDashboard, Sparkles, RefreshCw, ShoppingBag, DollarSign, Package2, ClipboardList } from "lucide-react";
import styles from "./AdminDashboard.module.css";

interface OrderItem {
  id: string;
  quantity: number;
  price: number;
  product: {
    name: string;
  };
}

interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerAddress: string;
  customerPhone: string;
  totalAmount: number;
  status: string;
  createdAt: any;
  items: OrderItem[];
}

interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
}

export default function AdminDashboard({
  initialOrders,
  initialProducts,
}: {
  initialOrders: Order[];
  initialProducts: Product[];
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleResetDatabase = async () => {
    if (!confirm("Are you sure you want to reset the database and seed default toys? This will clear all current orders!")) {
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/admin/seed", {
        method: "POST",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to reset database.");
      }

      setMessage(data.message || "Database seeded!");
      router.refresh();
    } catch (err: any) {
      alert(err.message || "Reset failed.");
    } finally {
      setLoading(false);
    }
  };

  const totalRevenue = initialOrders.reduce((sum, order) => sum + order.totalAmount, 0);

  return (
    <div>
      {/* Title */}
      <div className={styles.header}>
        <div className={styles.titleLine}>
          <LayoutDashboard size={28} className={styles.icon} />
          <h1>Magical Admin Hub</h1>
        </div>
        <p>Manage order adoptions and monitor plush/doll stock levels.</p>
      </div>

      {/* Seeding Control */}
      <div className={`${styles.controlPanel} glass-card`}>
        <div>
          <h4>Developer & Testing Controls</h4>
          <p>Reset inventory levels and delete all test orders back to default seed state.</p>
        </div>
        <div className={styles.btnGroup}>
          <button
            onClick={() => router.refresh()}
            className="btn btn-secondary"
            style={{ padding: "10px 16px", gap: "8px" }}
          >
            <RefreshCw size={16} />
            <span>Refresh Stats</span>
          </button>
          <button
            onClick={handleResetDatabase}
            disabled={loading}
            className="btn btn-gold"
            style={{ padding: "10px 20px", gap: "8px" }}
          >
            <Sparkles size={16} />
            <span>{loading ? "Re-seeding..." : "Reset & Seed DB"}</span>
          </button>
        </div>
      </div>

      {message && <div className={styles.successMessage}>{message}</div>}

      {/* KPI Stats */}
      <div className={styles.kpiGrid}>
        <div className={`${styles.kpiCard} glass-card`}>
          <div className={styles.kpiHeader}>
            <span>Total Orders</span>
            <ClipboardList size={22} className={styles.kpiIconPink} />
          </div>
          <h2>{initialOrders.length}</h2>
        </div>

        <div className={`${styles.kpiCard} glass-card`}>
          <div className={styles.kpiHeader}>
            <span>Total Earnings</span>
            <DollarSign size={22} className={styles.kpiIconGold} />
          </div>
          <h2>₹{totalRevenue.toFixed(2)}</h2>
        </div>

        <div className={`${styles.kpiCard} glass-card`}>
          <div className={styles.kpiHeader}>
            <span>Active Products</span>
            <Package2 size={22} className={styles.kpiIconLav} />
          </div>
          <h2>{initialProducts.length}</h2>
        </div>
      </div>

      {/* Main Grid: Orders & Products */}
      <div className={styles.mainGrid}>
        {/* Left: Orders list */}
        <div className={styles.tableColumn}>
          <div className={`${styles.tableCard} glass-card`}>
            <h3>Placed Orders ({initialOrders.length})</h3>
            {initialOrders.length > 0 ? (
              <div className={styles.ordersList}>
                {initialOrders.map((order) => (
                  <div key={order.id} className={styles.orderItem}>
                    <div className={styles.orderHeader}>
                      <div>
                        <h4>{order.customerName}</h4>
                        <span className={styles.orderEmail}>{order.customerEmail}</span>
                      </div>
                      <span className={styles.orderTotal}>₹{order.totalAmount.toFixed(2)}</span>
                    </div>

                    <div className={styles.orderDetails}>
                      <p>
                        <strong>Phone:</strong> {order.customerPhone || "N/A"}
                      </p>
                      <p>
                        <strong>Address:</strong> {order.customerAddress}
                      </p>
                      <p>
                        <strong>Date:</strong> {new Date(order.createdAt).toLocaleString()}
                      </p>
                    </div>

                    <div className={styles.orderProducts}>
                      <h5>Adopted Friends:</h5>
                      <ul>
                        {order.items.map((item) => (
                          <li key={item.id}>
                            {item.product?.name || "Deleted Toy"} <strong>x{item.quantity}</strong> (₹{item.price.toFixed(2)})
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className={styles.emptyTable}>No orders placed yet. Add toys to cart and checkout!</div>
            )}
          </div>
        </div>

        {/* Right: Products list */}
        <div className={styles.sideColumn}>
          <div className={`${styles.tableCard} glass-card`}>
            <h3>Inventory Levels</h3>
            <div className={styles.productList}>
              {initialProducts.map((prod) => (
                <div key={prod.id} className={styles.productRow}>
                  <div>
                    <h4>{prod.name}</h4>
                    <span
                      className={`${styles.catBadge} badge ${
                        prod.category === "teddy-bears" ? "badge-pink" : "badge-lavender"
                      }`}
                    >
                      {prod.category === "teddy-bears" ? "Bear" : "Doll"}
                    </span>
                  </div>
                  <div className={styles.prodDetails}>
                    <span className={styles.prodPrice}>₹{prod.price.toFixed(2)}</span>
                    <span
                      className={`${styles.stockBadge} ${
                        prod.stock > 0 ? styles.stockOk : styles.stockOut
                      }`}
                    >
                      {prod.stock} left
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
