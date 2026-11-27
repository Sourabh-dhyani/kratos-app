import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function Signup() {
  const navigate = useNavigate();

  return (
    <main className="flex min-h-full items-center bg-white px-5 pt-14 pb-10 font-sans text-[#0F1035]">
      <section className="mx-auto w-full max-w-md">
        <button
          type="button"
          onClick={() => navigate("/login")}
          className="mb-4 flex items-center gap-1 text-xs font-semibold text-neutral-500 hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Login
        </button>

        <div className="mb-6 flex justify-center">
          <img
            src="/logo.png"
            alt="Kratos Insoles"
            className="h-20 w-20 object-contain mix-blend-multiply"
          />
        </div>

        <header className="mb-6 text-center">
          <h1 className="text-xl font-bold tracking-tight">Create an Account</h1>
          <p className="mt-1 text-sm text-neutral-500">
            Join Kratos Performance for custom fit tracking.
          </p>
        </header>

        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            navigate("/home");
          }}
        >
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-700">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Alex Morgan"
              required
              className="h-11 w-full rounded-lg border border-neutral-200 bg-white px-3 text-sm outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-700">
              Email Address
            </label>
            <input
              type="email"
              placeholder="alex@example.com"
              required
              className="h-11 w-full rounded-lg border border-neutral-200 bg-white px-3 text-sm outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-700">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              required
              className="h-11 w-full rounded-lg border border-neutral-200 bg-white px-3 text-sm outline-none focus:border-primary"
            />
          </div>

          <button
            type="submit"
            className="h-11 w-full rounded-lg bg-primary text-sm font-bold text-white shadow-md active:scale-95 transition"
          >
            Create Account
          </button>
        </form>

        <p className="mt-4 text-center text-xs text-neutral-500">
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="font-bold text-primary hover:underline"
          >
            Log in
          </button>
        </p>
      </section>
    </main>
  );
}
