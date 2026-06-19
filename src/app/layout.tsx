import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Maddy Bears - Magical Teddy Bears & Baby Dolls",
  description: "A magical online dream shop themed for girl babies and young girls featuring cute fluffy teddy bears and beautiful princess baby dolls.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          <main style={{ minHeight: "calc(100vh - 200px)" }}>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
