import React, { useState } from "react";
import {
  Package,
  Truck,
  CheckCircle2,
  ShieldCheck,
  ChevronDown,
  ShoppingBag,
} from "lucide-react";
import Navbar from "../components/Navbar";
import BottomNavbar from "../components/BottomNavbar";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

// Fallback sample data. If CartContext exposes `orders`, those are used instead.
const SAMPLE_ORDERS = [
  {
    id: "KR-9942",
    date: "Dec 6",
    status: "shipped",
    eta: "Tomorrow",
    items: [
      {
        name: "Kratos Carbon Pro",
        image: "/loginpage.jpg",
        size: "10.5 US",
        quantity: 1,
        price: 79,
      },
    ],
  },
  {
    id: "KR-8120",
    date: "Nov 12",
    status: "delivered",
    items: [
      {
        name: "Kratos Aero Lite",
        image: "/insole_aero_lite.jpg",
        size: "10.5 US",
        quantity: 1,
        price: 59,
      },
    ],
  },
];

const STEPS = [
  { key: "ordered", label: "Ordered", icon: Package },
  { key: "shipped", label: "Shipped", icon: Truck },
  { key: "delivered", label: "Delivered", icon: CheckCircle2 },
];

const STATUS_STYLES = {
  ordered: "bg-amber-50 text-amber-700",
  shipped: "bg-blue-50 text-blue-700",
  delivered: "bg-emerald-50 text-emerald-700",
};

const STATUS_LABELS = {
  ordered: "Processing",
  shipped: "In Transit",
  delivered: "Delivered",
};

function Stepper({ status }) {
  const current = STEPS.findIndex((s) => s.key === status);

  return (
    <div className="flex items-start">
      {STEPS.map((step, i) => {
        const done = i <= current;
        const Icon = step.icon;
        return (
          <React.Fragment key={step.key}>
            <div className="flex w-16 flex-col items-center gap-1.5">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
                  done
                    ? "bg-[#0F1035] text-white"
                    : "border border-neutral-200 bg-white text-neutral-300"
                }`}
              >
                <Icon className="h-4 w-4" />
              </div>
              <span
                className={`text-[10px] font-semibold ${
                  done ? "text-[#0F1035]" : "text-neutral-400"
                }`}
              >
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={`mt-4 h-0.5 flex-1 rounded-full ${
                  i < current ? "bg-[#0F1035]" : "bg-neutral-200"
                }`}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

function OrderCard({ order, onReorder, onWarranty }) {
  const [open, setOpen] = useState(order.status !== "delivered");
  const total = order.items.reduce(
    (sum, i) => sum + Number(i.price) * (i.quantity || 1),
    0,
  );
  const delivered = order.status === "delivered";

  return (
    <article className="overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.025)]">
      {/* Header */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 p-4 text-left"
      >
        <div>
          <p className="text-sm font-bold">Order #{order.id}</p>
          <p className="mt-0.5 text-[11px] text-neutral-400">
            Placed {order.date}
            {!delivered && order.eta && ` · Arrives ${order.eta}`}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
              STATUS_STYLES[order.status]
            }`}
          >
            {STATUS_LABELS[order.status]}
          </span>
          <ChevronDown
            className={`h-4 w-4 text-neutral-400 transition-transform ${
              open ? "rotate-180" : ""
            }`}
          />
        </div>
      </button>

      {/* Items */}
      <div className="space-y-3 px-4">
        {order.items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <img
              src={item.image}
              alt={item.name}
              className="h-14 w-14 shrink-0 rounded-xl bg-[#F5F6F8] object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="line-clamp-1 text-sm font-bold">{item.name}</p>
              <p className="mt-0.5 text-[11px] text-neutral-400">
                {item.size} · Qty {item.quantity || 1}
              </p>
            </div>
            <span className="text-sm font-extrabold">
              ${(Number(item.price) * (item.quantity || 1)).toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      {/* Tracker (expandable) */}
      {open && (
        <div className="mx-4 mt-4 rounded-xl bg-[#F7F8FA] px-3 py-4">
          <Stepper status={order.status} />
        </div>
      )}

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between border-t border-neutral-100 px-4 py-3">
        <div>
          <p className="text-[11px] text-neutral-400">Total</p>
          <p className="text-sm font-extrabold">${total.toFixed(2)}</p>
        </div>
        <div className="flex gap-2">
          {delivered && (
            <button
              type="button"
              onClick={onWarranty}
              className="flex h-9 items-center gap-1.5 rounded-lg bg-neutral-100 px-3 text-xs font-bold transition active:scale-95"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Warranty
            </button>
          )}
          <button
            type="button"
            onClick={onReorder}
            className="h-9 rounded-lg bg-[#0F1035] px-4 text-xs font-bold text-white transition active:scale-95"
          >
            Reorder
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Orders() {
  const navigate = useNavigate();
  const { showToast, orders: contextOrders } = useCart();
  const [tab, setTab] = useState("active");

  const orders = contextOrders?.length ? contextOrders : SAMPLE_ORDERS;
  const activeOrders = orders.filter((o) => o.status !== "delivered");
  const pastOrders = orders.filter((o) => o.status === "delivered");
  const visible = tab === "active" ? activeOrders : pastOrders;

  const TABS = [
    { key: "active", label: "Active", count: activeOrders.length },
    { key: "past", label: "Past", count: pastOrders.length },
  ];

  return (
    <div className="min-h-full bg-[#FAFAFB] font-sans text-[#0F1035] pb-24">
      <Navbar />

      <main className="mx-auto max-w-2xl space-y-5 px-4 pt-[68px] md:pt-[102px]">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">My Orders</h1>
          <p className="mt-1 text-xs text-neutral-500">
            Track shipments and manage your Kratos warranties.
          </p>
        </div>

        {/* Tabs */}
        <div
          className="grid grid-cols-2 gap-1 rounded-xl bg-neutral-100 p-1"
          role="tablist"
        >
          {TABS.map(({ key, label, count }) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              onClick={() => setTab(key)}
              className={`h-10 rounded-lg text-xs font-bold transition ${
                tab === key
                  ? "bg-white text-[#0F1035] shadow-sm"
                  : "text-neutral-500"
              }`}
            >
              {label} ({count})
            </button>
          ))}
        </div>

        {/* List */}
        {visible.length > 0 ? (
          <div className="space-y-3">
            {visible.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onReorder={() => navigate("/explore")}
                onWarranty={() =>
                  showToast("🛡️ Carbon Shield Warranty: 320 days active.")
                }
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center py-20 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100">
              <ShoppingBag className="h-7 w-7 text-neutral-400" />
            </div>
            <h2 className="text-base font-bold">
              {tab === "active" ? "No active orders" : "No past orders yet"}
            </h2>
            <p className="mt-1.5 max-w-[230px] text-xs leading-5 text-neutral-400">
              {tab === "active"
                ? "Orders you place will be tracked here."
                : "Delivered orders will show up here."}
            </p>
            <button
              type="button"
              onClick={() => navigate("/explore")}
              className="mt-5 rounded-xl bg-[#0F1035] px-5 py-3 text-xs font-semibold text-white"
            >
              Start Exploring
            </button>
          </div>
        )}
      </main>

      <BottomNavbar />
    </div>
  );
}
