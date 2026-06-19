import Link from "next/link";
import Image from "next/image";
import { Sparkles, Heart, Gift, Smile } from "lucide-react";
import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/ProductCard";
import styles from "./page.module.css";

// Hardcoded fallback data in case database URL isn't loaded during the build phase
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

export const revalidate = 0; // Always fetch fresh database entries

export default async function Home() {
  let products: any[] = [];
  try {
    products = await prisma.product.findMany({
      where: { isFeatured: true },
      take: 4,
    });
    if (products.length === 0) {
      products = fallbackProducts;
    }
  } catch (error) {
    console.error("Database connection failed in Homepage component. Using fallback data.", error);
    products = fallbackProducts;
  }

  return (
    <div className={styles.wrapper}>
      {/* Hero Banner Section */}
      <section className={styles.hero}>
        <div className={`${styles.heroContainer} container`}>
          <div className={styles.heroText}>
            <div className={styles.badgeLine}>
              <Sparkles className={styles.sparkle} size={16} />
              <span>Magical Dreams for Little Princesses</span>
            </div>
            <h1 className={styles.heroTitle}>
              Cozy Teddy Bears & Beautiful Princess Dolls
            </h1>
            <p className={styles.heroSub}>
              Step into a fairytale world of ultra-soft plushies and lovely baby dolls designed with sweet pastel themes. Crafted with love, perfect for cuddles, playtime, and memory-making.
            </p>
            <div className={styles.heroActions}>
              <Link href="/shop" className="btn btn-primary">
                Shop Magical Toys
              </Link>
              <Link href="/shop?category=teddy-bears" className="btn btn-secondary">
                Meet the Bears
              </Link>
            </div>
          </div>
          <div className={styles.heroGraphic}>
            <div className={`${styles.imageFrame} animate-float`}>
              <Image
                src="/images/teddy-rosie.png"
                alt="Magical Teddy Bear Rosie"
                width={360}
                height={360}
                className={styles.heroImg}
                priority
              />
            </div>
            {/* Soft glowing bubbles */}
            <div className={styles.bubble1}></div>
            <div className={styles.bubble2}></div>
          </div>
        </div>
      </section>

      {/* Highlights / Features Section */}
      <section className={styles.features}>
        <div className="container">
          <h2 className={styles.sectionTitle}>What Makes Maddy Bears Magical?</h2>
          <div className={styles.featuresGrid}>
            <div className={`${styles.featureCard} glass-card`}>
              <div className={styles.featureIconContainer}>
                <Heart className={styles.featureIcon} size={28} />
              </div>
              <h3>Super Soft Cuddles</h3>
              <p>Made with high-density premium cotton candy plush that feels like hugging a cloud.</p>
            </div>

            <div className={`${styles.featureCard} glass-card`}>
              <div className={styles.featureIconContainer}>
                <Smile className={styles.featureIcon} size={28} />
              </div>
              <h3>100% Baby Safe</h3>
              <p>Hypoallergenic, non-toxic, and hand-stitch finished to ensure safe play for all ages.</p>
            </div>

            <div className={`${styles.featureCard} glass-card`}>
              <div className={styles.featureIconContainer}>
                <Gift className={styles.featureIcon} size={28} />
              </div>
              <h3>Gift Box Packed</h3>
              <p>Every toy is wrapped in pastel tissue paper, sparkles, and a beautiful pink gift box.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collection Section */}
      <section className={styles.collection}>
        <div className="container">
          <div className={styles.collectionHeader}>
            <div>
              <h2 className={styles.sectionTitleLeft}>Featured Sweethearts</h2>
              <p className={styles.sectionSubLeft}>Meet our most popular, high-rated plush companions and baby dolls.</p>
            </div>
            <Link href="/shop" className={`${styles.viewAllBtn} btn btn-secondary`}>
              View All Toys
            </Link>
          </div>

          <div className="grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.testimonials}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Cuddle Club Reviews</h2>
          <div className={styles.testimonialsGrid}>
            <div className={`${styles.testiCard} glass-card`}>
              <p className={styles.testiText}>
                &ldquo;My daughter absolute loves the Princess Bella doll! She carries it everywhere. The quality is exceptional and the packaging was pure magic!&rdquo;
              </p>
              <div className={styles.testiUser}>
                <div className={styles.avatar}>🎀</div>
                <div>
                  <h4>Sarah M.</h4>
                  <span>Mom of Lily (4 yrs)</span>
                </div>
              </div>
            </div>

            <div className={`${styles.testiCard} glass-card`}>
              <p className={styles.testiText}>
                &ldquo;The Rosie Velvet Bear is the softest plush I have ever felt. The pink color is beautiful, and it sits perfectly on my daughter&apos;s nursery cloud shelf.&rdquo;
              </p>
              <div className={styles.testiUser}>
                <div className={styles.avatar}>🧸</div>
                <div>
                  <h4>Emily R.</h4>
                  <span>Newborn Girl Mom</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
