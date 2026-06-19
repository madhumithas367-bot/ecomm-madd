import { prisma } from "@/lib/prisma";
import ShopCatalog from "@/components/ShopCatalog";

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

export const revalidate = 0; // Always fresh products

export default async function ShopPage() {
  let products: any[] = [];
  try {
    products = await prisma.product.findMany();
    if (products.length === 0) {
      products = fallbackProducts;
    }
  } catch (error) {
    console.error("Database connection failed in ShopPage component. Using fallback data.", error);
    products = fallbackProducts;
  }

  return (
    <div style={{ padding: "48px 0" }}>
      <div className="container">
        <ShopCatalog initialProducts={products} />
      </div>
    </div>
  );
}
