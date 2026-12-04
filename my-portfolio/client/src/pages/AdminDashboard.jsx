import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  LayoutDashboard,
  Eye,
  FolderKanban,
  Brain,
  Mail,
  LogOut,
  ExternalLink,
  UserRound,
  Code2,
  Menu,
  X,
} from "lucide-react";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [admin, setAdmin] = useState({ name: "Aakash", email: "" });
  const [stats, setStats] = useState({
    views: null,
    projects: null,
    skills: null,
    messages: null,
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = sessionStorage.getItem("adminToken");

    if (!token) {
      navigate("/admin-login", { replace: true });
      return;
    }

    try {
      const savedAdmin = sessionStorage.getItem("adminInfo");

      if (savedAdmin) {
        setAdmin((prev) => ({ ...prev, ...JSON.parse(savedAdmin) }));
      }
    } catch {
      sessionStorage.removeItem("adminInfo");
    }

    const loadDashboard = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/dashboard",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (response.status === 401 || response.status === 403) {
          sessionStorage.removeItem("adminToken");
          sessionStorage.removeItem("adminInfo");
          navigate("/admin-login", { replace: true });
          return;
        }

        if (!response.ok) {
          throw new Error(data.message || "Unable to load dashboard");
        }

        if (data.admin) {
          setAdmin((prev) => ({ ...prev, ...data.admin }));
        }

        if (data.stats) {
          setStats((prev) => ({ ...prev, ...data.stats }));
        }
      } catch (err) {
        setError(
          err.message === "Failed to fetch"
            ? "Backend se connect nahi ho pa raha."
            : err.message
        );
      }
    };

    loadDashboard();
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem("adminToken");
    sessionStorage.removeItem("adminInfo");
    navigate("/admin-login", { replace: true });
  };

  const cards = [
    { title: "Portfolio Views", value: stats.views, icon: Eye },
    { title: "Projects", value: stats.projects, icon: FolderKanban },
    { title: "Skills", value: stats.skills, icon: Brain },
    { title: "Messages", value: stats.messages, icon: Mail },
  ];

  const navigation = [
    { label: "Overview", icon: LayoutDashboard, href: "#overview" },
    { label: "My Skills", icon: Brain, href: "#skills" },
    { label: "My Projects", icon: FolderKanban, href: "#projects" },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Topbar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-gray-950/95 backdrop-blur">
        <div className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="text-2xl font-extrabold">
            Aakash<span className="text-cyan-400">.</span>
            <span className="ml-2 text-sm font-normal text-gray-400">
              Admin
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="hidden items-center gap-2 text-sm text-gray-400 hover:text-cyan-400 sm:flex"
            >
              View Portfolio <ExternalLink size={15} />
            </Link>

            <button
              onClick={handleLogout}
              className="hidden items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-gray-300 transition hover:border-red-400/40 hover:text-red-400 sm:flex"
            >
              <LogOut size={16} /> Logout
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              className="rounded-lg border border-white/10 p-2 sm:hidden"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="space-y-3 border-t border-white/10 px-5 py-4 sm:hidden">
            <Link to="/" className="block text-sm text-gray-300">
              View Portfolio
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-sm text-red-400"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        )}
      </header>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[220px_1fr] lg:px-8">
        {/* Sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-2xl border border-white/10 bg-gray-900 p-4">
            <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-gray-500">
              Workspace
            </p>

            <nav className="space-y-2">
              {navigation.map(({ label, icon: Icon, href }, index) => (
                <a
                  key={label}
                  href={href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                    index === 0
                      ? "bg-cyan-500/10 text-cyan-400"
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon size={18} />
                  {label}
                </a>
              ))}
            </nav>

            <div className="mt-8 rounded-xl border border-white/10 bg-gray-950 p-4">
              <Code2 className="mb-3 text-cyan-400" size={22} />
              <p className="text-sm font-semibold">Developer Profile</p>
              <p className="mt-2 text-xs leading-5 text-gray-500">
                Full Stack + Gen AI Developer
              </p>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main id="overview" className="min-w-0 space-y-8">
          <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-gray-900 via-gray-900 to-cyan-950/60 p-6 sm:p-9">
            <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl" />

            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10">
                <UserRound size={32} className="text-cyan-400" />
              </div>

              <div>
                <p className="text-sm text-cyan-400">ADMIN WORKSPACE</p>
                <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
                  Welcome back, {admin.name || "Aakash"}!
                </h1>
                <p className="mt-3 text-sm leading-6 text-gray-400">
                  Manage your portfolio, showcase your work and track your
                  progress from one place.
                </p>
                {admin.email && (
                  <p className="mt-2 text-xs text-gray-500">{admin.email}</p>
                )}
              </div>
            </div>
          </section>

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-amber-500/20 bg-amber-500/10 p-4 text-sm leading-6 text-amber-200"
            >
              {error}
              <p className="mt-1 text-xs text-amber-200/70">
                Dashboard API abhi backend mein create nahi hui hai, toh
                statistics tab tak load nahi honge.
              </p>
            </div>
          )}

          {/* Stats */}
          <section>
            <div className="mb-5">
              <h2 className="text-xl font-bold">Portfolio Overview</h2>
              <p className="mt-1 text-sm text-gray-500">
                Your portfolio at a glance
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {cards.map(({ title, value, icon: Icon }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-white/10 bg-gray-900 p-5 transition hover:-translate-y-1 hover:border-cyan-400/30"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">{title}</span>
                    <div className="rounded-xl bg-cyan-400/10 p-2.5 text-cyan-400">
                      <Icon size={20} />
                    </div>
                  </div>

                  <p className="mt-5 text-3xl font-bold">
                    {value ?? "—"}
                  </p>
                  <p className="mt-2 text-xs text-gray-500">
                    {value == null ? "Awaiting backend data" : "Total"}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section id="skills" className="rounded-2xl border border-white/10 bg-gray-900 p-6 sm:p-7">
            <h2 className="text-xl font-bold">My Skills</h2>
            <p className="mt-2 text-sm text-gray-400">
              Technologies I work with
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              {[
                "HTML",
                "CSS",
                "JavaScript",
                "React.js",
                "Node.js",
                "Express.js",
                "MongoDB",
                "Tailwind CSS",
                "Gen AI",
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-white/10 bg-gray-950 px-4 py-2 text-sm text-gray-300 transition hover:border-cyan-400/40 hover:text-cyan-400"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section id="projects" className="rounded-2xl border border-white/10 bg-gray-900 p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">My Projects</h2>
                <p className="mt-2 text-sm text-gray-400">
                  Your featured development work
                </p>
              </div>

              <Link
                to="/projects"
                className="text-sm text-cyan-400 transition hover:text-cyan-300"
              >
                View Portfolio Projects →
              </Link>
            </div>

            <div className="mt-5 rounded-xl border border-dashed border-white/10 p-6 text-center">
              <FolderKanban className="mx-auto text-gray-500" size={30} />
              <p className="mt-3 font-medium">Projects Overview</p>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Next, we will connect this section to your MongoDB data and
                display your real project details.
              </p>
            </div>
          </section>

          <footer className="pb-4 text-center text-xs text-gray-600">
            © {new Date().getFullYear()} Aakash · Admin Workspace
          </footer>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;