import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "../lib/supabase";

const steps = [
  { key: "pending", label: "Order placed" },
  { key: "matched", label: "Rider matched" },
  { key: "picked_up", label: "Picked up" },
  { key: "in_transit", label: "On the way" },
  { key: "delivered", label: "Delivered" },
];

export default function OrderTracking() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from("orders").select("*").eq("id", orderId).single();
      setOrder(data);
    })();
  }, [orderId]);

  const currentIndex = order ? steps.findIndex((s) => s.key === order.status) : 0;

  return (
    <div className="max-w-md mx-auto pb-8">
      <div className="px-6 pt-8 pb-4">
        <h1 className="text-[22px] font-semibold text-text-primary">Order status</h1>
        <p className="text-text-secondary text-sm">Order #{orderId.slice(0, 8)}</p>
      </div>

      <div className="px-6">
        <div className="bg-surface border border-border rounded-2xl p-5 mb-6">
          {steps.map((step, i) => (
            <div key={step.key} className="flex items-start gap-3 pb-5 last:pb-0 relative">
              {i < steps.length - 1 && (
                <div
                  className={`absolute left-[11px] top-6 w-0.5 h-full ${
                    i < currentIndex ? "bg-primary" : "bg-border"
                  }`}
                />
              )}
              <div
                className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center z-10 ${
                  i <= currentIndex ? "bg-primary" : "bg-border"
                }`}
              >
                {i <= currentIndex && <div className="w-2 h-2 bg-white rounded-full" />}
              </div>
              <p
                className={`text-sm pt-0.5 ${
                  i <= currentIndex ? "text-text-primary font-medium" : "text-text-secondary"
                }`}
              >
                {step.label}
              </p>
            </div>
          ))}
        </div>

        <p className="text-sm text-text-secondary text-center mb-6">
          {order?.auto_match
            ? "We're matching you with the nearest available rider."
            : "Waiting for a rider to accept this delivery."}
        </p>

        <button
          onClick={() => navigate("/home")}
          className="w-full bg-surface border border-border text-text-primary font-semibold rounded-xl py-3.5"
        >
          Back to home
        </button>
      </div>
    </div>
  );
}
