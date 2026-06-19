import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import ProductDetailView from "@/components/ProductDetailView";

const fallbackProducts = [
  {
    id: "fallback-1",
    name: "Rosie Velvet Bear",
    category: "teddy-bears",
    price: 1499.00,
    imageUrl: "/images/teddy-rosie.png",
    description: "A gorgeous, super soft blush-pink teddy bear wearing a beautiful rose-gold satin bow. Perfect for cuddling and adding a touch of magic to any room!",
    stock: 12,
    rating: 4.9,
    isFeatured: true,
  },
  {
    id: "fallback-2",
    name: "Lavender Dreams Bear",
    category: "teddy-bears",
    price: 1299.00,
    imageUrl: "/images/teddy-lavender.png",
    description: "A soothing lavender-colored plush bear that has eyes closed and holds a shiny pink star. Made of premium hypoallergenic cotton candy plush.",
    stock: 18,
    rating: 4.8,
    isFeatured: true,
  },
  {
    id: "fallback-3",
    name: "Princess Bella Doll",
    category: "baby-dolls",
    price: 1999.00,
    imageUrl: "/images/doll-bella.png",
    description: "A gorgeous baby doll with beautiful curly blonde hair, wearing a stunning pink lace princess gown with gold embroidery details.",
    stock: 8,
    rating: 5.0,
    isFeatured: true,
  },
  {
    id: "fallback-4",
    name: "Sleeping Newborn Sophie",
    category: "baby-dolls",
    price: 1799.00,
    imageUrl: "/images/doll-sophie.png",
    description: "An incredibly realistic sleeping newborn baby doll snuggled inside a cozy pink knitted sleep-sack and matching bonnet.",
    stock: 10,
    rating: 4.7,
    isFeatured: true,
  },
];

export const revalidate = 0; // Always fresh database entries

// Next.js dynamic routing expects params to be a Promise in newer versions
export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  let product = null;
  try {
    product = await prisma.product.findUnique({
      where: { id },
    });
  } catch (error) {
    console.error("Database connection failed in ProductPage. Using fallback lookup.", error);
  }

  // Fallback search if database is empty/unavailable
  if (!product) {
    product = fallbackProducts.find((p) => p.id === id) || null;
  }

  if (!product) {
    notFound();
  }

  return (
    <div style={{ padding: "64px 0" }}>
      <div className="container">
        <ProductDetailView product={product} />
      </div>
    </div>
  );
}
