import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function StoreDetail() {
  const { storeId } = useParams();
  const navigate = useNavigate();
  const [store, setStore] = useState(null);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({}); // productId -> qty

  useEffect(() => {
    (async () => {
      const { data: storeData } = await supabase
        .from("stores")
        .select("*")
        .eq("id", storeId)
        .single();
      setStore(storeData);

      const { data: productData } = await supabase
        .from("products")
        .select("*")
        .eq("store_id", storeId)
        .eq("in_stock", true);
      setProducts(productData || []);
    })();
  }, [storeId]);

  const addToCart = (product) => {
    setCart((prev) => ({ ...prev, [product.id]: (prev[product.id] || 0) + 1 }));
  };

  const removeFromCart = (product) => {
    setCart((prev) => {
      const next = { ...prev };
      if (next[product.id] > 1) next[product.id] -= 1;
      else delete next[product.id];
      return next;
    });
  };

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartTotal = products.reduce(
    (sum, p) => sum + (cart[p.id] || 0) * Number(p.price),
    0
  );

  const goToCheckout = () => {
    const items = products
      .filter((p) => cart[p.id])
      .map((p) => ({ ...p, quantity: cart[p.id] }));
    navigate("/checkout", { state: { store, items, total: cartTotal } });
  };

  if (!store) return <div className="p-6 text-text-secondary">Loading store…</div>;

  return (
    <div className="max-w-md mx-auto pb-32">
      <div className="px-6 pt-8 pb-4 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="text-text-secondary text-lg">
          ←
        </button>
        <div>
          <h1 className="text-[20px] font-semibold text-text-primary">{store.name}</h1>
          <p className="text-sm text-text-secondary">{store.category}</p>
        </div>
      </div>

      <div className="px-6 flex flex-col gap-3">
        {products.length === 0 && (
          <p className="text-text-secondary text-sm">No products listed yet.</p>
        )}
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-surface border border-border rounded-2xl p-4 flex items-center justify-between gap-3"
          >
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-text-primary truncate">{product.name}</h3>
              <p className="text-sm text-text-secondary">₦{Number(product.price).toLocaleString()}</p>
            </div>
            {cart[product.id] ? (
              <div className="flex items-center gap-3 bg-background rounded-full px-2 py-1">
                <button
                  onClick={() => removeFromCart(product)}
                  className="w-7 h-7 rounded-full bg-surface border border-border text-text-primary font-semibold"
                >
                  −
                </button>
                <span className="text-sm font-semibold w-4 text-center">{cart[product.id]}</span>
                <button
                  onClick={() => addToCart(product)}
                  className="w-7 h-7 rounded-full bg-primary text-white font-semibold"
                >
                  +
                </button>
              </div>
            ) : (
              <button
                onClick={() => addToCart(product)}
                className="text-sm font-semibold text-primary border border-primary rounded-full px-4 py-2"
              >
                Add
              </button>
            )}
          </div>
        ))}
      </div>

      {cartCount > 0 && (
        <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-4">
          <button
            onClick={goToCheckout}
            className="w-full bg-primary text-white font-semibold rounded-xl py-4 flex items-center justify-between px-5 shadow-lg"
          >
            <span>{cartCount} item{cartCount > 1 ? "s" : ""}</span>
            <span>₦{cartTotal.toLocaleString()} · Checkout →</span>
          </button>
        </div>
      )}
    </div>
  );
}
