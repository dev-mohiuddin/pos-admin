// components/charts/RevenueComparisonChart.jsx

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
  Area,
  AreaChart,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  RadialBarChart,
  RadialBar,
} from "recharts";
import { useState } from "react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const revenueData = [
  { month: "Jan", y2024: 0, y2025: 50 },
  { month: "Feb", y2024: 100, y2025: 150 },
  { month: "Mar", y2024: 800, y2025: 400 },
  { month: "Apr", y2024: 1300, y2025: 700 },
  { month: "May", y2024: 1200, y2025: 500 },
  { month: "Jun", y2024: 800, y2025: 200 },
  { month: "Jul", y2024: 1700, y2025: 1300 },
  { month: "Aug", y2024: 1600, y2025: 1250 },
  { month: "Sep", y2024: 1500, y2025: 1100 },
  { month: "Oct", y2024: 1600, y2025: 1400 },
  { month: "Nov", y2024: 1800, y2025: 1700 },
  { month: "Dec", y2024: 2000, y2025: 1900 },
];

const clientData = [
  { month: "Jan", y2024: 500, y2025: 300 },
  { month: "Feb", y2024: 700, y2025: 400 },
  { month: "Mar", y2024: 650, y2025: 450 },
  { month: "Apr", y2024: 600, y2025: 500 },
  { month: "May", y2024: 2400, y2025: 1300 },
  { month: "Jun", y2024: 0, y2025: 0 },
  { month: "Jul", y2024: 1100, y2025: 1000 },
  { month: "Aug", y2024: 900, y2025: 900 },
  { month: "Sep", y2024: 800, y2025: 1000 },
  { month: "Oct", y2024: 950, y2025: 1100 },
  { month: "Nov", y2024: 1000, y2025: 1200 },
  { month: "Dec", y2024: 1100, y2025: 1300 },
];

const followUpData = [
  { name: "ABK", date: "03/02/25", time: "04:30PM", preference: "Call" },
  { name: "XYZ", date: "03/03/25", time: "09:00AM", preference: "Call" },
  { name: "MLP", date: "03/04/25", time: "01:15PM", preference: "Call" },
  { name: "HJK", date: "03/05/25", time: "10:00AM", preference: "Call" },
  { name: "RFD", date: "03/06/25", time: "02:45PM", preference: "Call" },
  { name: "QWE", date: "03/07/25", time: "11:30AM", preference: "Call" },
  { name: "TYU", date: "03/08/25", time: "01:15PM", preference: "Call" },
];

const paymentData = [
  {
    trading: "ABK",
    legal: "GreenLeaf",
    category: "Restaurant",
    address: "Dhaka",
    date: "25/05/25",
  },
  {
    trading: "XYZ",
    legal: "FreshStart",
    category: "Restaurant",
    address: "Dhaka",
    date: "25/05/25",
  },
  {
    trading: "MLP",
    legal: "BrightFuture",
    category: "Restaurant",
    address: "Dhaka",
    date: "25/05/25",
  },
  {
    trading: "HJK",
    legal: "EcoWave",
    category: "Restaurant",
    address: "Dhaka",
    date: "25/05/25",
  },
  {
    trading: "RFD",
    legal: "NatureNest",
    category: "Restaurant",
    address: "Dhaka",
    date: "25/05/25",
  },
  {
    trading: "QWE",
    legal: "PureEssence",
    category: "Restaurant",
    address: "Dhaka",
    date: "25/05/25",
  },
  {
    trading: "TYU",
    legal: "VitalityHub",
    category: "Restaurant",
    address: "Dhaka",
    date: "25/05/25",
  },
];

const yearData = [
  { name: "Lead", value: 2000, color: "#FF9900" },
  { name: "Hot Lead", value: 1500, color: "#82ca9d" },
  { name: "Work In Progress", value: 500, color: "#00BFFF" },
];
const invoiceData = [
  { name: "Total Invoice", value: 2000, color: "#FF9900" },
  { name: "Paid", value: 1500, color: "#82ca9d" },
  { name: "Pending", value: 500, color: "#00BFFF" },
];
const data = [
  { name: "Lead", value: 2000, color: "#FF9900" },
  { name: "Hot Lead", value: 1500, color: "#82ca9d" },
  { name: "Work In Progress", value: 500, color: "#00BFFF" },
];
export function RevenueComparisonChart() {
  return (
    <Card className="dark:bg-cblack1">
      <CardHeader>
        <CardTitle>Revenue Generate Comparison</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={revenueData}>
            <defs>
              <linearGradient id="color2024" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="color2025" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#facc15" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#facc15" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="month" stroke="currentColor" />
            <YAxis stroke="currentColor" />
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <Tooltip />
            <Legend />
            <Area
              type="monotone"
              dataKey="y2024"
              stroke="#3b82f6"
              fillOpacity={1}
              fill="url(#color2024)"
            />
            <Area
              type="monotone"
              dataKey="y2025"
              stroke="#facc15"
              fillOpacity={1}
              fill="url(#color2025)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
export function ClientGrowthChart() {
  const [selectedYear, setSelectedYear] = useState("2025");

  return (
    <Card className="dark:bg-cblack1">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Client Growth Comparison</CardTitle>
        <Select
          value={selectedYear}
          onValueChange={(val) => setSelectedYear(val)}
        >
          <SelectTrigger className="w-20 h-8">
            <SelectValue placeholder="Year" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2024">2024</SelectItem>
            <SelectItem value="2025">2025</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={clientData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis dataKey="month" stroke="currentColor" />
            <YAxis stroke="currentColor" />
            <Tooltip />
            <Legend />
            <Bar dataKey="y2024" fill="#3b82f6" />
            <Bar dataKey="y2025" fill="#facc15" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function FollowUpTable() {
  return (
    <Card className="dark:bg-cblack1">
      <CardHeader>
        <CardTitle>Recent Follow up Date</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-sm border-muted">
                <th className="py-2 px-4 ">Trading Name</th>
                <th className="py-2 px-4">Date</th>
                <th className="py-2 px-4">Time</th>
                <th className="py-2 px-4">Preference</th>
              </tr>
            </thead>
            <tbody>
              {followUpData.map((item, index) => (
                <tr key={index} className="border-b border-muted/50">
                  <td className="py-2 px-4">{item.name}</td>
                  <td className="py-2 px-4">{item.date}</td>
                  <td className="py-2 px-4">{item.time}</td>
                  <td className="py-2 px-4">{item.preference}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

export function LeadComparisonChart() {
  return (
    <Card className="p-4 w-full dark:bg-cblack1">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-sm font-medium">
          Lead, Hot Lead, Work In progress Comparison
        </h2>
        <div className="flex gap-2">
          <Select>
            <SelectTrigger className="w-[100px] h-8 text-xs">
              <SelectValue placeholder="July" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="july">July</SelectItem>
              <SelectItem value="august">August</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="w-[100px] h-8 text-xs">
              <SelectValue placeholder="2025" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2025">2025</SelectItem>
              <SelectItem value="2024">2024</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
            label
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
}

export function InvoiceAnalysisChart() {
  return (
    <Card className="dark:bg-cblack1 p-4 w-full">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-sm font-medium">Invoice Analysis</h2>
        <div className="flex gap-2">
          <Select>
            <SelectTrigger className="w-[100px] h-8 text-xs">
              <SelectValue placeholder="July" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="july">July</SelectItem>
              <SelectItem value="august">August</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="w-[100px] h-8 text-xs">
              <SelectValue placeholder="2025" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2025">2025</SelectItem>
              <SelectItem value="2024">2024</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={invoiceData}
            cx="50%"
            cy="50%"
            innerRadius={40}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
            label
          >
            {invoiceData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
}

export function LeadComparisonYearChart() {
  return (
    <Card className="dark:bg-cblack1 p-4 w-full">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-sm font-medium">
          Lead, Hot Lead, Work In progress Comparison
        </h2>
        <div className="flex gap-2">
          <Select>
            <SelectTrigger className="w-[100px] h-8 text-xs">
              <SelectValue placeholder="July" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="july">July</SelectItem>
              <SelectItem value="august">August</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="w-[100px] h-8 text-xs">
              <SelectValue placeholder="2025" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2025">2025</SelectItem>
              <SelectItem value="2024">2024</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={yearData}
            cx="50%"
            cy="50%"
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
            label
          >
            {yearData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
}

export function DuePaymentTable() {
  return (
    <Card className="dark:bg-cblack1 p-4 w-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-medium">Due Payment</h2>
        <div className="flex gap-2">
          <Select>
            <SelectTrigger className="w-[100px] h-8 text-xs">
              <SelectValue placeholder="July" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="july">July</SelectItem>
              <SelectItem value="august">August</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="w-[100px] h-8 text-xs">
              <SelectValue placeholder="2025" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2025">2025</SelectItem>
              <SelectItem value="2024">2024</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-muted-foreground border-b">
              <th className="p-2">Trading Name</th>
              <th className="p-2">Legal Name</th>
              <th className="p-2">Category</th>
              <th className="p-2">Address</th>
              <th className="p-2">S.E Date</th>
            </tr>
          </thead>
          <tbody>
            {paymentData.map((row, index) => (
              <tr key={index} className="border-b hover:bg-muted">
                <td className="p-2 font-medium">{row.trading}</td>
                <td className="p-2">{row.legal}</td>
                <td className="p-2">{row.category}</td>
                <td className="p-2">{row.address}</td>
                <td className="p-2 text-primary">{row.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
