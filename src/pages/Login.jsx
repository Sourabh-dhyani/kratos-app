import { Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <main className="flex min-h-full items-center bg-white px-5 pt-16 pb-10 font-sans text-[#0F1035]">
      <section className="mx-auto w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <img
            src="/logo.png"
            alt="Kratos Insoles"
            className="h-28 w-28 object-contain mix-blend-multiply"
          />
        </div>

        <header className="mb-6">
          <h1 className="text-lg font-bold tracking-tight">
            Login to your account
          </h1>
          <p className="mt-1 text-sm leading-5 text-neutral-500">
            Enter your email below to login to your account
          </p>
        </header>

        <form className="space-y-6">
          <div>
            <label
              htmlFor="login-email"
              className="mb-2 block text-sm font-semibold"
            >
              Email
            </label>
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="m@example.com"
              required
              className="h-11 w-full rounded-lg border border-neutral-200 bg-white px-3 text-sm text-[#0F1035] shadow-sm outline-none transition placeholder:text-neutral-500 focus:border-[#6E3219] focus:ring-2 focus:ring-[#6E3219]/15"
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between gap-3">
              <label htmlFor="login-password" className="text-sm font-semibold">
                Password
              </label>
              <button
                type="button"
                className="text-sm font-medium text-primary underline-offset-2 hover:underline"
              >
                Forgot your password?
              </button>
            </div>
            <div className="relative">
              <input
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="h-11 w-full rounded-lg border border-neutral-200 bg-white px-3 pr-11 text-sm text-[#0F1035] shadow-sm outline-none transition focus:border-[#6E3219] focus:ring-2 focus:ring-[#6E3219]/15"
              />
              <button
                type="button"
                aria-label="Show password"
                className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-neutral-500 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#6E3219]"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="space-y-3 pt-1">
            <button
              type="button"
              onClick={() => navigate("/home")}
              className="h-11 w-full rounded-lg bg-primary text-sm font-bold text-white transition active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E3219] focus-visible:ring-offset-2"
            >
              Login
            </button>
            <button
              type="button"
              className="h-11 w-full rounded-lg border border-neutral-200 bg-white text-sm font-semibold text-[#0F1035] shadow-sm transition hover:bg-neutral-50 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E3219] focus-visible:ring-offset-2"
            >
              Login with Google
            </button>
          </div>
        </form>

        <p className="mt-4 text-center text-sm text-neutral-500">
          Don&apos;t have an account?{" "}
          <button
            type="button"
            className="font-medium text-primary underline underline-offset-2"
          >
            Sign up
          </button>
        </p>
      </section>
    </main>
  );
}
