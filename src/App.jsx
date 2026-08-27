import { BrowserRouter, Routes, Route } from "react-router-dom";
import RoleSelect from "./pages/RoleSelect";
import CustomerAuth from "./pages/CustomerAuth";
import CustomerHome from "./pages/CustomerHome";
import Marketplace from "./pages/Marketplace";
import StoreDetail from "./pages/StoreDetail";
import Checkout from "./pages/Checkout";
import OrderTracking from "./pages/OrderTracking";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background">
        <Routes>
          <Route path="/" element={<RoleSelect />} />
          <Route path="/auth/customer" element={<CustomerAuth />} />
          <Route path="/home" element={<CustomerHome />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/store/:storeId" element={<StoreDetail />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/tracking/:orderId" element={<OrderTracking />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
