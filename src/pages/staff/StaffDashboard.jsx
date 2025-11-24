
import React, { useState } from "react";
import {
  Users,
  Clock,
  QrCode,
  BarChart3,
  Settings,
  Calendar,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";

const TABS = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "live-queue", label: "Live Queue", icon: Clock },
  { id: "scan", label: "Scan QR", icon: QrCode },
  { id: "bookings", label: "Bookings", icon: Calendar },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
];

const MOCK_SLOTS = [
  { time: "07:00-08:30", booked: 210, capacity: 250, pct: 84 },
  { time: "12:30-14:00", booked: 310, capacity: 300, pct: 103 },
  { time: "17:30-19:00", booked: 180, capacity: 250, pct: 72 },
];

export default function StaffDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  /* ---------- HEADER ---------- */
  const Header = () => (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <span className="text-2xl font-extrabold">
          <span className="text-slate-800">Eat</span>
          <span className="text-orange-500">Easy</span>
        </span>
        <span className="text-xs text-slate-500 ml-2">Staff Portal · University of Zimbabwe</span>
      </div>

      {/* User strip */}
      <div className="text-sm text-slate-600">Welcome, <span className="font-semibold text-slate-800">T. Nyathi</span></div>
    </header>
  );

  /* ---------- NAV ---------- */
  const SideNav = () => (
    <aside className="w-64 bg-slate-800 text-white flex flex-col">
      <div className="px-5 py-6">
        <h2 className="text-lg font-semibold tracking-wide">Navigation</h2>
      </div>
      <nav className="flex-1 px-4 space-y-2">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition ${
              activeTab === id
                ? "bg-blue-900 text-white"
                : "text-slate-300 hover:bg-slate-700 hover:text-white"
            }`}
          >
            <Icon className="h-5 w-5" />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );

  /* ---------- CONTENT ---------- */
  const Content = () => {
    switch (activeTab) {
      case "overview":
        return <Overview />;
      case "live-queue":
        return <LiveQueue />;
      case "scan":
        return <ScanQR />;
      case "bookings":
        return <Bookings />;
      case "analytics":
        return <Analytics />;
      case "settings":
        return <SettingsTab />;
      default:
        return <Overview />;
    }
  };

  /* ---------- TAB COMPONENTS ---------- */
  const Overview = () => (
    <div className="p-6 grid gap-6">
      <h1 className="text-2xl font-bold text-slate-800">Dashboard Overview</h1>

      {/* KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Today Bookings" value="700" />
        <MetricCard label="Meals Served" value="645" />
        <MetricCard label="No-Show" value="55" />
        <MetricCard label="Peak Congestion" value="103%" badge={<AlertTriangle className="inline text-orange-500" />} />
      </div>

      {/* Slot table */}
      <div className="bg-white rounded-xl shadow border border-gray-200 p-4">
        <h2 className="font-semibold text-slate-700 mb-3">Booking Status per Slot</h2>
        <div className="overflow-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 text-slate-700">
              <tr>
                <th className="px-3 py-2 text-left">Time Slot</th>
                <th className="px-3 py-2 text-left">Booked</th>
                <th className="px-3 py-2 text-left">Capacity</th>
                <th className="px-3 py-2 text-left">Utilisation</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_SLOTS.map((s, idx) => (
                <tr key={idx} className="border-t">
                  <td className="px-3 py-2">{s.time}</td>
                  <td className="px-3 py-2">{s.booked}</td>
                  <td className="px-3 py-2">{s.capacity}</td>
                  <td className="px-3 py-2">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        s.pct > 100 ? "bg-orange-100 text-orange-700" : "bg-green-100 text-green-700"
                      }`}
                    >
                      {s.pct}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const MetricCard = ({ label, value, badge }) => (
    <div className="bg-white rounded-xl shadow border border-gray-200 p-4 flex items-center justify-between">
      <div>
        <div className="text-slate-500 text-sm">{label}</div>
        <div className="text-2xl font-bold text-slate-800">{value}</div>
      </div>
      {badge}
    </div>
  );

  const LiveQueue = () => (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-800 mb-4">Live Queue Monitor</h1>
      <div className="bg-white rounded-xl shadow border border-gray-200 p-4">
        <div className="flex items-center gap-3">
          <Clock className="text-slate-600" />
          <span className="text-slate-700">Currently serving queue number</span>
          <span className="ml-auto text-3xl font-bold text-slate-800">A184</span>
        </div>
        <div className="mt-4 text-sm text-slate-600">Estimated wait for last student: <span className="font-semibold">7 min</span></div>
      </div>
    </div>
  );

  const ScanQR = () => (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-800 mb-4">Scan Student QR</h1>
      <div className="bg-white rounded-xl shadow border border-gray-200 p-6 flex flex-col items-center">
        <div className="w-80 h-80 bg-slate-100 border-2 border-dashed border-slate-300 rounded-lg flex items-center justify-center">
          <QrCode className="h-20 w-20 text-slate-400" />
          <span className="ml-3 text-slate-500">Camera feed placeholder</span>
        </div>
        <button className="mt-4 px-5 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700">
          Open Scanner
        </button>
      </div>
    </div>
  );

  const Bookings = () => (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-800 mb-4">Today’s Bookings</h1>
      <div className="bg-white rounded-xl shadow border border-gray-200 p-4 text-slate-600">Table / calendar view placeholder</div>
    </div>
  );

  const Analytics = () => (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-800 mb-4">Meal Demand Analytics</h1>
      <div className="bg-white rounded-xl shadow border border-gray-200 p-4 text-slate-600">Charts placeholder</div>
    </div>
  );

  const SettingsTab = () => (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-800 mb-4">Settings</h1>
      <div className="bg-white rounded-xl shadow border border-gray-200 p-4 text-slate-600">Configuration placeholder</div>
    </div>
  );

  /* ---------- RENDER ---------- */
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex flex-1">
        <SideNav />
        <main className="flex-1 bg-gray-50">
          <Content />
        </main>
      </div>
    </div>
  );
}
