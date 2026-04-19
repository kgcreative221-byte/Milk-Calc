import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

// Generate full March dataset (15 customers rotating)
const customers = [
  "Ravi Sharma","Amit Patel","Suresh Yadav","Vikas Gupta","Rajesh Verma",
  "Pooja Singh","Neha Jain","Ankit Mishra","Deepak Choudhary","Manoj Tiwari",
  "Kiran Joshi","Sunil Mehta","Rohit Saxena","Arjun Nair","Priya Kapoor"
];

const data = [];
for (let i = 1; i <= 30; i++) {
  const customer = customers[i % customers.length];
  const quantity = Math.floor(Math.random() * 10) + 5; // 5–15 liters
  const payment = quantity * 60; // ₹60 per liter
  data.push({
    date: `2026-03-${i.toString().padStart(2, "0")}`,
    customer,
    quantity,
    payment
  });
}

const COLORS = ["#4f46e5", "#06b6d4", "#22c55e", "#f59e0b", "#ef4444"];

export default function Dashboard() {
  const [selectedDate, setSelectedDate] = useState(null);

  const filteredData = selectedDate
    ? data.filter((d) => d.date === selectedDate)
    : data;

  const totalSales = filteredData.reduce((acc, curr) => acc + curr.payment, 0);
  const totalQuantity = filteredData.reduce((acc, curr) => acc + curr.quantity, 0);

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-4">Milk Sales Dashboard (March 2026)</h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <Card className="bg-gray-800">
          <CardContent>
            <p>Total Sales</p>
            <h2 className="text-2xl font-bold">₹{totalSales}</h2>
          </CardContent>
        </Card>
        <Card className="bg-gray-800">
          <CardContent>
            <p>Total Quantity (Liters)</p>
            <h2 className="text-2xl font-bold">{totalQuantity} L</h2>
          </CardContent>
        </Card>
      </div>

      {/* Date Filter */}
      <input
        type="date"
        className="border p-2 mb-4 text-black"
        onChange={(e) => setSelectedDate(e.target.value)}
      />

      {/* Pie Chart */}
      <div className="bg-gray-800 p-4 rounded-2xl shadow">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={filteredData}
              dataKey="payment"
              nameKey="customer"
              outerRadius={100}
            >
              {filteredData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Table */}
      <div className="mt-6">
        <table className="table-auto border w-full text-center">
          <thead>
            <tr className="bg-gray-700">
              <th className="border px-2">Date</th>
              <th className="border px-2">Customer</th>
              <th className="border px-2">Quantity</th>
              <th className="border px-2">Payment</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((row, index) => (
              <tr key={index}>
                <td className="border px-2">{row.date}</td>
                <td className="border px-2">{row.customer}</td>
                <td className="border px-2">{row.quantity}</td>
                <td className="border px-2">₹{row.payment}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}