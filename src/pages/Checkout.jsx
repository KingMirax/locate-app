import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function Checkout() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [placing, setPlacing] = useState(false);
  const [autoMatch, setAutoMatch] = useState(true);
  const [error, setError] = useState("");

  if (!state) {
    navigate("/marketplace");
    return null;
  }

  const { store, items, total } = state;
  const deliveryFee = 800;

  const placeOrder = async () => {
    setPlacing(true);
    setError("");
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Please log in again.");

      const { data: profile } = await supabase
        .from("profiles")
        .select("id")
        .eq("auth_user_id", user.id)
        .single();

      const { data: order, error: orderError } = await supabase
        .from("orders")
        .insert({
          customer_profile_id: profile.id,
          store_id: store.id,
          pickup_type: "platform_store",
          status: "pending",
          auto_match: autoMatch,
          total_amount: total + deliveryFee,
        })
        .select()
        .single();
      if (orderError) throw orderError;

      const orderItems = items.map((item) => ({
        order_id: order.id,
        product_id: item.id,
        quantity: item.quantity,
        unit_price: item.price,
      }));
      const { error: itemsError } = await supabase.from("order_items").insert(orderItems);
      if (itemsError) throw itemsError;

      navigate(`/tracking/${order.id}`);
    } catch (err) {
      setError(err.message || "Couldn't place order. Try again.");
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="max-w-md mx-auto pb-8">
      <div className="px-6 pt-8 pb-4 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="text-text-secondary text-lg">
          ←
        </button>
        <h1 className="text-[22px] font-semibold text-text-primary">Checkout</h1>
      </div>

      <div className="px-6">
        <div className="bg-surface border border-border rounded-2xl p-4 mb-4">
          <h2 className="font-semibold text-text-primary mb-3">{store.name}</h2>
          {items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm py-1.5">
              <span className="text-text-secondary">
                {item.quantity}× {item.name}
              </span>
              <span className="text-text-primary font-medium">
                ₦{(item.price * item.quantity).toLocaleString()}
              </span>
            </div>
          ))}
        </div>

        <div className="bg-surface border border-border rounded-2xl p-4 mb-4">
          <div className="flex justify-between text-sm py-1">
            <span className="text-text-secondary">Subtotal</span>
            <span className="text-text-primary">₦{total.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm py-1">
            <span className="text-text-secondary">Delivery fee</span>
            <span className="text-text-primary">₦{deliveryFee.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-base font-semibold pt-2 mt-2 border-t border-border">
            <span>Total</span>
            <span>₦{(total + deliveryFee).toLocaleString()}</span>
          </div>
        </div>

        <button
          onClick={() => setAutoMatch(!autoMatch)}
          className="w-full bg-surface border border-border rounded-2xl p-4 flex items-center justify-between mb-6"
        >
          <div className="text-left">
            <p className="font-semibold text-text-primary text-sm">Auto-match rider</p>
            <p className="text-xs text-text-secondary">Fastest available rider picks this up</p>
          </div>
          <div
            className={`w-11 h-6 rounded-full flex items-center px-0.5 transition-colors ${
              autoMatch ? "bg-primary justify-end" : "bg-border justify-start"
            }`}
          >
            <div className="w-5 h-5 bg-white rounded-full" />
          </div>
        </button>

        {error && <p className="text-error text-sm mb-4">{error}</p>}

        <button
          onClick={placeOrder}
          disabled={placing}
          className="w-full bg-primary text-white font-semibold rounded-xl py-3.5 disabled:opacity-60"
        >
          {placing ? "Placing order…" : "Place order"}
        </button>
      </div>
    </div>
  );
}
