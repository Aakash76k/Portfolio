
import { NavLink } from "react-router-dom";
import { LockKeyhole } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    ["Home", "/"],
    ["About", "/about"],
    ["Skills", "/skills"],
    ["Projects", "/projects"],
    ["Education", "/education"],
    ["Contact", "/contact"],
  ];

  return (
    <footer className="border-t border-white/10 bg-gray-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-3">

          {/* Brand */}
          <div data-aos="fade-up">
            <NavLink
              to="/"
              className="text-2xl font-extrabold tracking-wide"
            >
              Aakash<span className="text-cyan-500">.</span>
            </NavLink>

            <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400">
              Full Stack + Gen AI Developer building modern, responsive and
              scalable web applications.
            </p>
          </div>

          {/* Quick Links */}
          <div data-aos="fade-up" data-aos-delay="100">
            <h3 className="text-lg font-bold">Quick Links</h3>

            <div className="mt-5 flex flex-col gap-3">
              {quickLinks.map(([label, path]) => (
                <NavLink
                  key={path}
                  to={path}
                  className={({ isActive }) =>
                    `text-sm transition ${
                      isActive
                        ? "text-cyan-500"
                        : "text-gray-400 hover:text-cyan-500"
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div data-aos="fade-up" data-aos-delay="200">
            <h3 className="text-lg font-bold">Connect With Me</h3>

            <div className="mt-5 flex flex-col gap-4">
              <a
                href="https://github.com/Aakash76k"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-400 transition hover:text-cyan-500"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-400 transition hover:text-cyan-500"
              >
                LinkedIn
              </a>

              <a
                href="mailto:your-email@gmail.com"
                className="text-sm text-gray-400 transition hover:text-cyan-500"
              >
                Email
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-center text-sm text-gray-500 sm:text-left">
            © {new Date().getFullYear()} Aakash. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <p className="text-sm text-gray-500">
              Built with{" "}
              <span className="text-cyan-500">React</span>
              {" & "}
              <span className="text-cyan-500">Tailwind CSS</span>
            </p>

            {/* Admin Login */}
            <NavLink
              to="/admin-login"
              aria-label="Admin Login"
              title="Admin Login"
              className="rounded-lg border border-white/10 p-2 text-gray-500 transition hover:border-cyan-500/50 hover:text-cyan-400"
            >
              <LockKeyhole size={17} />
            </NavLink>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
