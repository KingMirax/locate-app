import { useNavigate } from "react-router-dom";

const roles = [
  {
    id: "customer",
    title: "Customer",
    desc: "Send packages, shop from local stores, and get things delivered.",
    cta: "Continue as Customer",
    locked: false,
  },
  {
    id: "rider",
    title: "Rider",
    desc: "Earn by delivering. Requires ID verification before you can accept jobs.",
    cta: "Apply as Rider",
    locked: true,
  },
  {
    id: "business",
    title: "Business",
    desc: "List your store, manage orders, and reach more customers.",
    cta: "Register Business",
    locked: true,
  },
];

export default function RoleSelect() {
  const navigate = useNavigate();

  const handleSelect = (role) => {
    if (role.id === "customer") {
      navigate("/auth/customer");
    }
    // rider/business verification flows come later
  };

  return (
    <div className="min-h-screen flex flex-col justify-center px-6 py-12 max-w-md mx-auto">
      <div className="mb-10 text-center">
        <div className="w-14 h-14 bg-primary rounded-2xl mx-auto mb-4 flex items-center justify-center">
          <span className="text-white font-bold text-2xl">L</span>
        </div>
        <h1 className="text-[28px] font-bold text-text-primary mb-1">LOCATE</h1>
        <p className="text-text-secondary text-base">Everywhere has an address.</p>
      </div>

      <div className="flex flex-col gap-3">
        {roles.map((role) => (
          <button
            key={role.id}
            onClick={() => handleSelect(role)}
            className="text-left bg-surface border border-border rounded-2xl p-5 hover:border-primary transition-colors relative"
          >
            {role.locked && (
              <span className="absolute top-4 right-4 text-xs font-medium text-warning bg-orange-50 px-2 py-1 rounded-full">
                Verification required
              </span>
            )}
            <h2 className="text-lg font-semibold text-text-primary mb-1">{role.title}</h2>
            <p className="text-sm text-text-secondary mb-3 pr-24">{role.desc}</p>
            <span className="text-sm font-semibold text-primary">{role.cta} →</span>
          </button>
        ))}
      </div>
    </div>
  );
}
