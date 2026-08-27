import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function CustomerHome() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("send"); // send | shop
  const [profile, setProfile] = useState(null);
  const [pickupType, setPickupType] = useState(null); // offline_address | platform_store

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate("/auth/customer");
        return;
      }
      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("auth_user_id", user.id)
        .single();
      setProfile(data);
    })();
  }, [navigate]);

  return (
    <div className="max-w-md mx-auto pb-24">
      {/* Header */}
      <div className="px-6 pt-8 pb-4">
        <p className="text-text-secondary text-sm">Welcome back,</p>
        <h1 className="text-[22px] font-semibold text-text-primary">
          {profile?.full_name?.split(" ")[0] || "there"}
        </h1>
      </div>

      {/* Tab switcher */}
      <div className="px-6 mb-6">
        <div className="bg-surface border border-border rounded-full p-1 flex">
          <button
            onClick={() => setTab("send")}
            className={`flex-1 py-2.5 rounded-full text-sm font-semibold transition-colors ${
              tab === "send" ? "bg-primary text-white" : "text-text-secondary"
            }`}
          >
            Send
          </button>
          <button
            onClick={() => setTab("shop")}
            className={`flex-1 py-2.5 rounded-full text-sm font-semibold transition-colors ${
              tab === "shop" ? "bg-primary text-white" : "text-text-secondary"
            }`}
          >
            Shop
          </button>
        </div>
      </div>

      {tab === "send" ? (
        <div className="px-6">
          <h2 className="text-lg font-semibold text-text-primary mb-3">
            Where's the pickup?
          </h2>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => setPickupType("offline_address")}
              className={`text-left bg-surface border rounded-2xl p-5 transition-colors ${
                pickupType === "offline_address" ? "border-primary" : "border-border"
              }`}
            >
              <h3 className="font-semibold text-text-primary mb-1">A personal address</h3>
              <p className="text-sm text-text-secondary">
                Pick up from a home, office, or any offline location.
              </p>
            </button>
            <button
              onClick={() => setPickupType("platform_store")}
              className={`text-left bg-surface border rounded-2xl p-5 transition-colors ${
                pickupType === "platform_store" ? "border-primary" : "border-border"
              }`}
            >
              <h3 className="font-semibold text-text-primary mb-1">A listed store</h3>
              <p className="text-sm text-text-secondary">
                Pick up from a business already on LOCATE.
              </p>
            </button>
          </div>

          {pickupType && (
            <button
              onClick={() => navigate("/marketplace", { state: { fromSend: true } })}
              className="w-full bg-primary text-white font-semibold rounded-xl py-3.5 mt-6"
            >
              Continue
            </button>
          )}
        </div>
      ) : (
        <div className="px-6">
          <h2 className="text-lg font-semibold text-text-primary mb-3">Shop the marketplace</h2>
          <p className="text-sm text-text-secondary mb-4">
            Food, groceries, fashion, and pharmacy — all in one place.
          </p>
          <button
            onClick={() => navigate("/marketplace")}
            className="w-full bg-primary text-white font-semibold rounded-xl py-3.5"
          >
            Browse stores
          </button>
        </div>
      )}
    </div>
  );
}
