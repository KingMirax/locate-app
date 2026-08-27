import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

const categories = ["All", "Food", "Groceries", "Fashion", "Pharmacy"];

export default function Marketplace() {
  const navigate = useNavigate();
  const [category, setCategory] = useState("All");
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      let query = supabase.from("stores").select("*").eq("is_active", true);
      if (category !== "All") query = query.eq("category", category);
      const { data } = await query;
      setStores(data || []);
      setLoading(false);
    })();
  }, [category]);

  return (
    <div className="max-w-md mx-auto pb-24">
      <div className="px-6 pt-8 pb-4 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="text-text-secondary text-lg">
          ←
        </button>
        <h1 className="text-[22px] font-semibold text-text-primary">Marketplace</h1>
      </div>

      <div className="px-6 mb-5 flex gap-2 overflow-x-auto no-scrollbar">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
              category === c
                ? "bg-primary text-white border-primary"
                : "bg-surface text-text-secondary border-border"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="px-6 flex flex-col gap-3">
        {loading && <p className="text-text-secondary text-sm">Loading stores…</p>}
        {!loading && stores.length === 0 && (
          <p className="text-text-secondary text-sm">No stores in this category yet.</p>
        )}
        {stores.map((store) => (
          <button
            key={store.id}
            onClick={() => navigate(`/store/${store.id}`)}
            className="text-left bg-surface border border-border rounded-2xl p-4 flex items-center gap-4"
          >
            <div className="w-14 h-14 rounded-xl bg-background flex items-center justify-center text-lg font-bold text-primary flex-shrink-0">
              {store.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-text-primary truncate">{store.name}</h3>
              <p className="text-sm text-text-secondary truncate">{store.description}</p>
              <span className="text-xs text-text-secondary">{store.category}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
