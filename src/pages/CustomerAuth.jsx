import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function CustomerAuth() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("signup"); // signup | login
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (mode === "signup") {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
        });
        if (signUpError) throw signUpError;

        if (data.user) {
          const { error: profileError } = await supabase.from("profiles").insert({
            auth_user_id: data.user.id,
            role: "customer",
            full_name: fullName,
            email,
            verification_status: "not_required",
          });
          if (profileError) throw profileError;
        }
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) throw signInError;
      }
      navigate("/home");
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center px-6 py-12 max-w-md mx-auto">
      <button onClick={() => navigate("/")} className="text-text-secondary text-sm mb-6 text-left">
        ← Back
      </button>

      <h1 className="text-[28px] font-bold text-text-primary mb-1">
        {mode === "signup" ? "Create your account" : "Welcome back"}
      </h1>
      <p className="text-text-secondary mb-8">
        {mode === "signup" ? "Join LOCATE as a customer." : "Log in to your LOCATE account."}
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {mode === "signup" && (
          <div>
            <label className="text-sm font-medium text-text-primary mb-1 block">Full name</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full border border-border rounded-xl px-4 py-3 text-base outline-none focus:border-primary"
              placeholder="Adaeze Okonkwo"
            />
          </div>
        )}
        <div>
          <label className="text-sm font-medium text-text-primary mb-1 block">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-border rounded-xl px-4 py-3 text-base outline-none focus:border-primary"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-text-primary mb-1 block">Password</label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-border rounded-xl px-4 py-3 text-base outline-none focus:border-primary"
            placeholder="At least 6 characters"
          />
        </div>

        {error && <p className="text-error text-sm">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="bg-primary text-white font-semibold rounded-xl py-3.5 mt-2 disabled:opacity-60"
        >
          {loading ? "Please wait…" : mode === "signup" ? "Create account" : "Log in"}
        </button>
      </form>

      <button
        onClick={() => setMode(mode === "signup" ? "login" : "signup")}
        className="text-sm text-text-secondary mt-6 text-center"
      >
        {mode === "signup" ? "Already have an account? " : "New to LOCATE? "}
        <span className="text-primary font-semibold">
          {mode === "signup" ? "Log in" : "Sign up"}
        </span>
      </button>
    </div>
  );
}
