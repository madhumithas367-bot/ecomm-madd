import { prisma } from "@/lib/prisma";
import AdminDashboard from "@/components/AdminDashboard";

export const revalidate = 0; // Always fresh statistics

export default async function AdminPage() {
  let orders: any[] = [];
  let products: any[] = [];

  try {
    orders = await prisma.order.findMany({
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    products = await prisma.product.findMany();
  } catch (error) {
    console.error("Database connection failed in AdminPage. Admin dashboard is empty.", error);
  }

  return (
    <div style={{ padding: "48px 0" }}>
      <div className="container">
        <AdminDashboard initialOrders={orders} initialProducts={products} />
      </div>
    </div>
  );
}
