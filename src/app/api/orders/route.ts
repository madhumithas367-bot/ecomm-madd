import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { customerName, customerEmail, customerAddress, customerPhone, items } = body;

    if (!customerName || !customerEmail || !customerAddress || !items || items.length === 0) {
      return NextResponse.json(
        { error: "Missing required details. Please fill in all fields." },
        { status: 400 }
      );
    }

    // Run order placement in a database transaction to ensure atomicity
    const order = await prisma.$transaction(async (tx) => {
      // 1. Calculate total order amount and validate product stock
      let totalAmount = 0;
      const orderItemsToCreate = [];

      for (const item of items) {
        const product = await tx.product.findUnique({
          where: { id: item.id },
        });

        if (!product) {
          throw new Error(`Toy friend with ID ${item.id} could not be found!`);
        }

        if (product.stock < item.quantity) {
          throw new Error(`Oh no! ${product.name} is out of stock or doesn't have enough availability.`);
        }

        // Subtract stock
        await tx.product.update({
          where: { id: item.id },
          data: {
            stock: product.stock - item.quantity,
          },
        });

        totalAmount += product.price * item.quantity;
        orderItemsToCreate.push({
          productId: item.id,
          quantity: item.quantity,
          price: product.price,
        });
      }

      // 2. Create the Order
      const newOrder = await tx.order.create({
        data: {
          customerName,
          customerEmail,
          customerAddress,
          customerPhone: customerPhone || "",
          totalAmount,
          items: {
            create: orderItemsToCreate,
          },
        },
        include: {
          items: true,
        },
      });

      return newOrder;
    });

    return NextResponse.json({ success: true, orderId: order.id });
  } catch (error: any) {
    console.error("Order processing failed:", error);
    return NextResponse.json(
      { error: error.message || "Failed to process order. Please try again." },
      { status: 500 }
    );
  }
}
