import { NextResponse } from 'next/server';

export async function GET() {
  // 1. Donut Chart Data (Revenue by Category)
  const categories = [
    { name: 'Electronics', value: Math.floor(Math.random() * 5000) + 3000 },
    { name: 'Apparel', value: Math.floor(Math.random() * 4000) + 2000 },
    { name: 'Home Goods', value: Math.floor(Math.random() * 3000) + 1000 },
    { name: 'Beauty', value: Math.floor(Math.random() * 2000) + 500 },
  ];

  // 2. Data Grid (Live Streaming Orders)
  const statuses = ['Processing', 'Shipped', 'Review'];
  const transactions = Array.from({length: 6}).map(() => ({
    id: `ORD-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
    amount: (Math.random() * 300 + 15).toFixed(2),
    status: statuses[Math.floor(Math.random() * statuses.length)],
    time: new Date().toLocaleTimeString([], { hour12: false }),
    user: `usr_${Math.floor(Math.random() * 90000) + 10000}`
  }));

  // 3. Mini Sparkline (Order Velocity)
  const sparkline = Array.from({length: 20}).map(() => ({
    orders: Math.floor(Math.random() * 30) + 5
  }));

  // 4. Top KPIs
  const kpis = {
    gmv: (Math.random() * 10000 + 40000).toFixed(2),
    conversion: (Math.random() * 1.5 + 2.0).toFixed(1),
  };

  return NextResponse.json({ categories, transactions, sparkline, kpis });
}