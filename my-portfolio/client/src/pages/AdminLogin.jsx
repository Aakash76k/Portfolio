import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LockKeyhole, Mail, Eye, EyeOff, ArrowLeft } from "lucide-react";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      if (!data.token) {
        throw new Error("Server did not return an authentication token");
      }

      sessionStorage.setItem("adminToken", data.token);

      if (data.admin) {
        sessionStorage.setItem("adminInfo", JSON.stringify(data.admin));
      }

      navigate("/admin-dashboard", { replace: true });
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Backend se connection nahi ho raha. Server check karo."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-950 px-4 py-10 text-white">
      <div className="w-full max-w-md">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-cyan-400"
        >
          <ArrowLeft size={17} />
          Back to Portfolio
        </Link>

        <div className="rounded-2xl border border-white/10 bg-gray-900 p-6 shadow-2xl sm:p-9">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10">
            <LockKeyhole size={30} className="text-cyan-400" />
          </div>

          <h1 className="text-center text-3xl font-bold">
            Admin <span className="text-cyan-400">Login</span>
          </h1>

          <p className="mt-3 text-center text-sm text-gray-400">
            Sign in to manage your portfolio
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-2 block text-sm font-medium text-gray-300"
              >
                Email Address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-gray-950 px-4 focus-within:border-cyan-400">
                <Mail size={18} className="shrink-0 text-gray-500" />

                <input
                  id="admin-email"
                  type="email"
                  autoComplete="username"
                  placeholder="Enter your admin email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent py-3.5 text-sm outline-none placeholder:text-gray-600"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-2 block text-sm font-medium text-gray-300"
              >
                Password
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-gray-950 px-4 focus-within:border-cyan-400">
                <LockKeyhole size={18} className="shrink-0 text-gray-500" />

                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full min-w-0 bg-transparent py-3.5 text-sm outline-none placeholder:text-gray-600"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="text-gray-500 transition hover:text-cyan-400"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-500 py-3.5 font-semibold text-gray-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="mt-6 text-center text-xs leading-5 text-gray-500">
            Authorized administrator access only.
          </p>
        </div>

        <p className="mt-6 text-center text-sm text-gray-600">
          Aakash<span className="text-cyan-500">.</span> Portfolio
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;