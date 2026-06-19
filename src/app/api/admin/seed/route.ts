import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

export const revalidate = 0;

export async function POST() {
  let pool;
  try {
    pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
    const adapter = new PrismaPg(pool);
    const prisma = new PrismaClient({ adapter });

    console.log("Admin seeding triggered...");

    // Clean up
    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();
    await prisma.product.deleteMany();

    // Create 30 unique products
    const products = [
      // Teddy Bears (15 items)
      {
        name: "Rosie Velvet Bear",
        category: "teddy-bears",
        price: 1499.00,
        imageUrl: "/images/teddy-rosie.png",
        description: "A gorgeous, super soft blush-pink teddy bear wearing a beautiful rose-gold satin bow. Perfect for cuddling!",
        stock: 12,
        rating: 4.9,
        isFeatured: true,
      },
      {
        name: "Lavender Dreams Bear",
        category: "teddy-bears",
        price: 1299.00,
        imageUrl: "/images/teddy-lavender.png",
        description: "A soothing lavender-colored plush bear that has eyes closed and holds a shiny pink star.",
        stock: 18,
        rating: 4.8,
        isFeatured: true,
      },
      {
        name: "Cotton Candy Cloud Bear",
        category: "teddy-bears",
        price: 1599.00,
        imageUrl: "/images/teddy-cloud.png",
        description: "A super fluffy pastel pink and blue gradient bear that feels as airy and soft as fresh cotton candy!",
        stock: 15,
        rating: 4.8,
        isFeatured: true,
      },
      {
        name: "Sunny Honey Bear",
        category: "teddy-bears",
        price: 1199.00,
        imageUrl: "/images/teddy-honey.png",
        description: "A cute, sweet honey-yellow plush bear holding a small felt honey pot. Brings warmth and sunshine!",
        stock: 20,
        rating: 4.9,
        isFeatured: true,
      },
      {
        name: "Bubbles Pastel Bear",
        category: "teddy-bears",
        price: 1399.00,
        imageUrl: "/images/teddy-cloud.png",
        description: "A lovely pastel gradient teddy bear with sparkly ears, perfect for nurseries and bedrooms.",
        stock: 14,
        rating: 4.7,
        isFeatured: false,
      },
      {
        name: "Pink Ribbon Cuddler",
        category: "teddy-bears",
        price: 999.00,
        imageUrl: "/images/teddy-rosie.png",
        description: "A classic blush-pink cuddle buddy featuring a lovely pink checkered bow and soft velvety paws.",
        stock: 25,
        rating: 4.6,
        isFeatured: false,
      },
      {
        name: "Sweetheart Rose Bear",
        category: "teddy-bears",
        price: 1699.00,
        imageUrl: "/images/teddy-rosie.png",
        description: "A premium rose-petal soft teddy bear holding a tiny stuffed pink heart. A perfect gift of love.",
        stock: 10,
        rating: 5.0,
        isFeatured: true,
      },
      {
        name: "Lilac Hugger Bear",
        category: "teddy-bears",
        price: 1249.00,
        imageUrl: "/images/teddy-lavender.png",
        description: "A friendly lilac-colored plush teddy bear with a comforting weight, designed for cozy naptime hugs.",
        stock: 16,
        rating: 4.7,
        isFeatured: false,
      },
      {
        name: "Golden Honey Cuddler",
        category: "teddy-bears",
        price: 1099.00,
        imageUrl: "/images/teddy-honey.png",
        description: "A warm golden-furred bear with a friendly smiling face and a tiny embroidered honey bee on its foot.",
        stock: 22,
        rating: 4.8,
        isFeatured: false,
      },
      {
        name: "Marshmallow Star Bear",
        category: "teddy-bears",
        price: 1450.00,
        imageUrl: "/images/teddy-lavender.png",
        description: "Super-soft marshmallow texture bear holding a tiny glowing star accessory for a comforting sleep.",
        stock: 11,
        rating: 4.9,
        isFeatured: false,
      },
      {
        name: "Fairy Dust Pink Bear",
        category: "teddy-bears",
        price: 1799.00,
        imageUrl: "/images/teddy-rosie.png",
        description: "A magical teddy bear featuring subtle pink glittery stars on its ears and a shiny rose-gold crown.",
        stock: 8,
        rating: 5.0,
        isFeatured: true,
      },
      {
        name: "Sky Blue Cloud Bear",
        category: "teddy-bears",
        price: 1550.00,
        imageUrl: "/images/teddy-cloud.png",
        description: "A dreamy gradient blue and white plush bear that brings calm skies and happy dreams.",
        stock: 13,
        rating: 4.7,
        isFeatured: false,
      },
      {
        name: "Cozy Blossom Teddy",
        category: "teddy-bears",
        price: 1150.00,
        imageUrl: "/images/teddy-rosie.png",
        description: "Adorned with a floral blossom bow, this pink teddy is the perfect companion for tea parties.",
        stock: 19,
        rating: 4.6,
        isFeatured: false,
      },
      {
        name: "Sleeping Starlet Bear",
        category: "teddy-bears",
        price: 1349.00,
        imageUrl: "/images/teddy-lavender.png",
        description: "Featuring cute sleepy closed eyes, this lilac bear is dressed in a tiny pink sleeping bonnet.",
        stock: 17,
        rating: 4.8,
        isFeatured: false,
      },
      {
        name: "Honeycomb Sweet Teddy",
        category: "teddy-bears",
        price: 1299.00,
        imageUrl: "/images/teddy-honey.png",
        description: "A beautiful honey-yellow bear with a soft checkered scarf. Loved by children and toddlers.",
        stock: 15,
        rating: 4.9,
        isFeatured: false,
      },

      // Baby Dolls (15 items)
      {
        name: "Princess Bella Doll",
        category: "baby-dolls",
        price: 1999.00,
        imageUrl: "/images/doll-bella.png",
        description: "A gorgeous baby doll with curly blonde hair, wearing a stunning pink lace princess gown.",
        stock: 8,
        rating: 5.0,
        isFeatured: true,
      },
      {
        name: "Sleeping Newborn Sophie",
        category: "baby-dolls",
        price: 1799.00,
        imageUrl: "/images/doll-sophie.png",
        description: "An incredibly realistic sleeping newborn baby doll snuggled inside a cozy pink knitted sleep-sack.",
        stock: 10,
        rating: 4.7,
        isFeatured: true,
      },
      {
        name: "Princess Cinderella Doll",
        category: "baby-dolls",
        price: 2199.00,
        imageUrl: "/images/doll-cinderella.png",
        description: "A gorgeous fairytale baby doll with blue eyes, a tiny silver tiara, and a beautiful blue glitter dress.",
        stock: 6,
        rating: 5.0,
        isFeatured: true,
      },
      {
        name: "Little Mermaid Lily",
        category: "baby-dolls",
        price: 1899.00,
        imageUrl: "/images/doll-lily.png",
        description: "An adorable soft mermaid baby doll with a soft pink fish tail and sea-flower hair clip.",
        stock: 12,
        rating: 4.6,
        isFeatured: true,
      },
      {
        name: "Royal Princess Jasmine",
        category: "baby-dolls",
        price: 2299.00,
        imageUrl: "/images/doll-cinderella.png",
        description: "A stunning princess baby doll with beautiful details, a gold necklace, and a lovely teal dress.",
        stock: 7,
        rating: 4.9,
        isFeatured: false,
      },
      {
        name: "Newborn Sleepy Mia",
        category: "baby-dolls",
        price: 1699.00,
        imageUrl: "/images/doll-sophie.png",
        description: "A sweet newborn baby doll wearing a lavender sleeping cap and matching pajamas. Very realistic.",
        stock: 11,
        rating: 4.7,
        isFeatured: false,
      },
      {
        name: "Curly Hair Chloe",
        category: "baby-dolls",
        price: 1950.00,
        imageUrl: "/images/doll-bella.png",
        description: "A smiling baby doll with beautiful brown ringlet curls and a pink floral dress with satin bows.",
        stock: 9,
        rating: 4.8,
        isFeatured: false,
      },
      {
        name: "Magical Coral Mermaid",
        category: "baby-dolls",
        price: 1849.00,
        imageUrl: "/images/doll-lily.png",
        description: "An aquatic themed princess doll with coral pink tail and hair decorated with shiny pearls.",
        stock: 14,
        rating: 4.8,
        isFeatured: false,
      },
      {
        name: "Pretty Pink Ballerina",
        category: "baby-dolls",
        price: 2099.00,
        imageUrl: "/images/doll-bella.png",
        description: "Dressed in a beautiful sparkling pink tulle tutu and lace ballerina shoes. Ready for dance!",
        stock: 5,
        rating: 4.9,
        isFeatured: true,
      },
      {
        name: "Sweet Dreams Daisy",
        category: "baby-dolls",
        price: 1749.00,
        imageUrl: "/images/doll-sophie.png",
        description: "A peaceful sleeping baby doll holding a tiny plush sheep toy, wrapped in a fleece blanket.",
        stock: 13,
        rating: 4.8,
        isFeatured: false,
      },
      {
        name: "Fairy Wings Flora",
        category: "baby-dolls",
        price: 1899.00,
        imageUrl: "/images/doll-lily.png",
        description: "A magical forest fairy baby doll with soft pink wings and a dress made of flower petals.",
        stock: 10,
        rating: 4.9,
        isFeatured: false,
      },
      {
        name: "Princess Rapunzel Doll",
        category: "baby-dolls",
        price: 2250.00,
        imageUrl: "/images/doll-bella.png",
        description: "Featuring long braided hair woven with flowers, wearing a gorgeous purple royal gown.",
        stock: 8,
        rating: 5.0,
        isFeatured: false,
      },
      {
        name: "Royal Snow Princess",
        category: "baby-dolls",
        price: 2150.00,
        imageUrl: "/images/doll-cinderella.png",
        description: "A winter fairytale doll in a white fur-lined blue coat and a sparkling snowflake tiara.",
        stock: 7,
        rating: 4.7,
        isFeatured: false,
      },
      {
        name: "Cozy Bonnet Chloe",
        category: "baby-dolls",
        price: 1650.00,
        imageUrl: "/images/doll-sophie.png",
        description: "Dressed in a soft pink knitted coat and cute matching bonnet with teddy bear ears.",
        stock: 12,
        rating: 4.6,
        isFeatured: false,
      },
      {
        name: "Magic Starfish Lily",
        category: "baby-dolls",
        price: 1799.00,
        imageUrl: "/images/doll-lily.png",
        description: "A beautiful mermaid doll with shiny turquoise hair details and holding a tiny pink starfish.",
        stock: 15,
        rating: 4.7,
        isFeatured: false,
      },
    ];

    for (const product of products) {
      await prisma.product.create({
        data: product,
      });
    }

    await prisma.$disconnect();
    await pool.end();

    return NextResponse.json({ success: true, message: "Database reset & seeded successfully with 30 toys!" });
  } catch (error: any) {
    console.error("Admin seed failed:", error);
    if (pool) {
      try {
        await pool.end();
      } catch (_) {}
    }
    return NextResponse.json(
      { error: error.message || "Failed to reset database." },
      { status: 500 }
    );
  }
}
