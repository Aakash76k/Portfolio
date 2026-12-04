import React from "react";
import profileImage from "../assets/profile.jpeg";

const Home = () => {
  return (
    <>
      <section
        id="home"
        className="flex min-h-screen items-center overflow-hidden bg-gray-950 px-6 pt-24 text-white"
      >
        <div className="mx-auto grid w-full max-w-7xl items-center gap-16 md:grid-cols-2">
          {/* ================= LEFT CONTENT ================= */}
          <div
            data-aos="fade-right"
            data-aos-duration="1200"
            data-aos-delay="300"
          >
            <p className="mb-4 text-lg font-medium text-cyan-500">Hello, I'm</p>

            <h1 className="text-5xl font-extrabold leading-tight sm:text-6xl lg:text-7xl">
              Aakash
            </h1>

            <h2 className="mt-4 text-2xl font-bold text-gray-300 sm:text-3xl">
              Full Stack +{" "}
              <span className="text-cyan-500">Gen AI Developer</span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
              Computer Engineering graduate passionate about building modern,
              scalable and user-friendly web applications using React, Node.js,
              Express.js, MongoDB and Generative AI.
            </p>

            {/* Buttons */}
            <div
              className="mt-8 flex flex-wrap gap-4"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="700"
            >
              <a
                href="/projects"
                className="rounded-lg bg-cyan-600 px-6 py-3 font-semibold text-white transition duration-300 hover:bg-cyan-700 hover:shadow-lg hover:shadow-cyan-500/20"
              >
                View Projects
              </a>

              <a
                href="/contact"
                className="rounded-lg border border-gray-700 px-6 py-3 font-semibold text-white transition duration-300 hover:border-cyan-500 hover:text-cyan-500"
              >
                Hire Me
              </a>
            </div>

            {/* Social Links */}
            <div
              className="mt-8 flex gap-6"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="900"
            >
              <a
                href="https://github.com/Aakash76k"
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 transition duration-300 hover:text-white"
              >
                GitHub
              </a>

              <a
                href="#"
                className="text-gray-400 transition duration-300 hover:text-cyan-500"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* ================= RIGHT PROFILE ================= */}
          <div
            className="flex justify-center md:justify-end"
            data-aos="fade-left"
            data-aos-duration="1200"
            data-aos-delay="400"
          >
            <div className="relative h-[330px] w-[330px] sm:h-[390px] sm:w-[390px]">
              {/* Outer Glow */}
              <div className="absolute left-1/2 top-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-600/20 blur-3xl sm:h-[390px] sm:w-[390px]"></div>

              {/* Outer Circle */}
              <div className="absolute left-1/2 top-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/30 sm:h-[390px] sm:w-[390px]"></div>

              {/* Middle Circle */}
              <div className="absolute left-1/2 top-1/2 h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/40 sm:h-[340px] sm:w-[340px]"></div>

              {/* Profile Image */}
              <div className="absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-4 border-white bg-white shadow-2xl shadow-cyan-500/30 sm:h-[270px] sm:w-[270px]">
                <img
                  src={profileImage}
                  alt="Aakash"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* ================= TOP LEFT CARD ================= */}
              <div
                data-aos="zoom-in"
                data-aos-duration="800"
                data-aos-delay="1000"
                className="absolute left-0 top-5 rounded-2xl bg-white px-5 py-3 text-center shadow-xl sm:left-0 sm:top-8 sm:px-6 sm:py-4"
              >
                <h3 className="text-lg font-bold text-cyan-950 sm:text-xl">
                  5+
                </h3>

                <p className="text-xs font-medium text-cyan-600 sm:text-sm">
                  Clients
                </p>
              </div>

              {/* ================= TOP RIGHT CARD ================= */}
              <div
                data-aos="zoom-in"
                data-aos-duration="800"
                data-aos-delay="1200"
                className="absolute right-0 top-5 rounded-2xl bg-white px-5 py-3 text-center shadow-xl sm:right-0 sm:top-8 sm:px-6 sm:py-4"
              >
                <h3 className="text-lg font-bold text-cyan-950 sm:text-xl">
                  15+
                </h3>

                <p className="text-xs font-medium text-cyan-600 sm:text-sm">
                  Projects
                </p>
              </div>

              {/* ================= BOTTOM CARD ================= */}
              <div
                data-aos="zoom-in"
                data-aos-duration="800"
                data-aos-delay="1400"
                className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-2xl bg-white px-6 py-3 text-center shadow-xl sm:px-7"
              >
                <h3 className="text-base font-bold text-cyan-950 sm:text-lg">
                  Full Stack
                </h3>

                <p className="text-xs font-medium text-cyan-600 sm:text-sm">
                  Developer
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= QUICK STATS ================= */}
      <section className="border-y border-gray-800 bg-gray-900 px-6 py-12 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 text-center md:grid-cols-4">
          <div data-aos="fade-up">
            <h3 className="text-3xl font-extrabold text-cyan-500 sm:text-4xl">
              MERN
            </h3>
            <p className="mt-2 text-sm text-gray-400 sm:text-base">
              Full Stack Development
            </p>
          </div>

          <div data-aos="fade-up" data-aos-delay="100">
            <h3 className="text-3xl font-extrabold text-cyan-500 sm:text-4xl">
              React
            </h3>
            <p className="mt-2 text-sm text-gray-400 sm:text-base">
              Frontend Development
            </p>
          </div>

          <div data-aos="fade-up" data-aos-delay="200">
            <h3 className="text-3xl font-extrabold text-cyan-500 sm:text-4xl">
              MEN
            </h3>
            <p className="mt-2 text-sm text-gray-400 sm:text-base">
              Backend Development
            </p>
          </div>

          <div data-aos="fade-up" data-aos-delay="300">
            <h3 className="text-3xl font-extrabold text-cyan-500 sm:text-4xl">
              Gen AI
            </h3>
            <p className="mt-2 text-sm text-gray-400 sm:text-base">
              AI Application Development
            </p>
          </div>
        </div>
      </section>

      {/* WHAT I DO SECTION */}
      <section className="bg-gray-900 px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center" data-aos="fade-up">
            <p className="mb-3 font-semibold uppercase tracking-[0.3em] text-cyan-500">
              What I Do
            </p>

            <h2 className="text-3xl font-extrabold sm:text-5xl">
              Turning Ideas Into{" "}
              <span className="text-cyan-500">Digital Solutions</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
              I build modern web applications with clean UI, scalable backend
              systems, and AI-powered features.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {/* Frontend Card */}
            <div
              data-aos="fade-up"
              className="group rounded-2xl border border-gray-800 bg-gray-950 p-8 transition duration-300 hover:-translate-y-2 hover:border-cyan-500 hover:shadow-xl hover:shadow-cyan-500/10"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-500/10 text-3xl">
                💻
              </div>

              <h3 className="mb-4 text-xl font-bold">Frontend Development</h3>

              <p className="leading-7 text-gray-400">
                Creating responsive, interactive, and user-friendly interfaces
                using React, JavaScript, and Tailwind CSS.
              </p>

              <p className="mt-6 font-medium text-cyan-500">
                React · JavaScript · Tailwind CSS
              </p>
            </div>

            {/* Backend Card */}
            <div
              data-aos="fade-up"
              data-aos-delay="150"
              className="group rounded-2xl border border-gray-800 bg-gray-950 p-8 transition duration-300 hover:-translate-y-2 hover:border-cyan-500 hover:shadow-xl hover:shadow-cyan-500/10"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-500/10 text-3xl">
                ⚙️
              </div>

              <h3 className="mb-4 text-xl font-bold">Backend Development</h3>

              <p className="leading-7 text-gray-400">
                Building REST APIs, handling application logic, and connecting
                databases for full-stack applications.
              </p>

              <p className="mt-6 font-medium text-cyan-500">
                Node.js · Express.js · MongoDB
              </p>
            </div>

            {/* AI Card */}
            <div
              data-aos="fade-up"
              data-aos-delay="300"
              className="group rounded-2xl border border-gray-800 bg-gray-950 p-8 transition duration-300 hover:-translate-y-2 hover:border-cyan-500 hover:shadow-xl hover:shadow-cyan-500/10"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-500/10 text-3xl">
                🤖
              </div>

              <h3 className="mb-4 text-xl font-bold">Generative AI</h3>

              <p className="leading-7 text-gray-400">
                Exploring AI integrations and intelligent features to make web
                applications more useful.
              </p>

              <p className="mt-6 font-medium text-cyan-500">
                Gen AI · API Integration
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FEATURED PROJECTS ================= */}
      <section
        className="bg-gray-900 px-6 py-24 text-white"
        id="featured-projects"
      >
        <div className="mx-auto max-w-7xl">
          {/* Section Heading */}
          <div className="mb-14 text-center" data-aos="fade-up">
            <p className="mb-3 font-semibold uppercase tracking-[0.3em] text-cyan-500">
              My Portfolio
            </p>

            <h2 className="text-3xl font-extrabold sm:text-5xl">
              Featured <span className="text-cyan-500">Projects</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
              Here are some projects that showcase my development skills and
              practical learning.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Project 1 */}
            <article
              data-aos="fade-up"
              className="group overflow-hidden rounded-2xl border border-gray-800 bg-gray-950 transition duration-300 hover:-translate-y-2 hover:border-cyan-500/60"
            >
              <div className="flex h-48 items-center justify-center bg-gradient-to-br from-cyan-950 via-gray-900 to-blue-950">
                <div className="text-center">
                  <span className="text-5xl">💼</span>
                  <h3 className="mt-4 text-2xl font-bold">Job Finder</h3>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold">Job Finder Website</h3>

                <p className="mt-3 leading-7 text-gray-400">
                  A job-finding project built to practice responsive layouts,
                  JavaScript, and interactive UI.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {["HTML", "CSS", "JavaScript"].map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-gray-800 px-3 py-1 text-xs text-cyan-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href="https://github.com/Aakash76k/Job-Finder"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center gap-2 font-semibold text-cyan-400 transition hover:text-cyan-300"
                >
                  View on GitHub <span>↗</span>
                </a>
              </div>
            </article>

            {/* Project 2 */}
            <article
              data-aos="fade-up"
              data-aos-delay="150"
              className="group overflow-hidden rounded-2xl border border-gray-800 bg-gray-950 transition duration-300 hover:-translate-y-2 hover:border-cyan-500/60"
            >
              <div className="flex h-48 items-center justify-center bg-gradient-to-br from-purple-950 via-gray-900 to-cyan-950">
                <div className="text-center">
                  <span className="text-5xl">🎬</span>
                  <h3 className="mt-4 text-2xl font-bold">CineBook</h3>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold">Movie Ticket Booking</h3>

                <p className="mt-3 leading-7 text-gray-400">
                  A movie booking interface for exploring movies and practicing
                  booking flows in React.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {["React", "JavaScript", "CSS"].map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-gray-800 px-3 py-1 text-xs text-cyan-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href="https://github.com/Aakash76k"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center gap-2 font-semibold text-cyan-400 transition hover:text-cyan-300"
                >
                  Explore GitHub <span>↗</span>
                </a>
              </div>
            </article>

            {/* Project 3 */}
            <article
              data-aos="fade-up"
              data-aos-delay="300"
              className="group overflow-hidden rounded-2xl border border-gray-800 bg-gray-950 transition duration-300 hover:-translate-y-2 hover:border-cyan-500/60"
            >
              <div className="flex h-48 items-center justify-center bg-gradient-to-br from-emerald-950 via-gray-900 to-cyan-950">
                <div className="text-center">
                  <span className="text-5xl">🌦️</span>
                  <h3 className="mt-4 text-2xl font-bold">Weather App</h3>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold">Weather Application</h3>

                <p className="mt-3 leading-7 text-gray-400">
                  A weather project to practice API requests, asynchronous
                  JavaScript, and dynamic UI updates.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {["JavaScript", "API", "CSS"].map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-gray-800 px-3 py-1 text-xs text-cyan-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href="https://github.com/Aakash76k"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center gap-2 font-semibold text-cyan-400 transition hover:text-cyan-300"
                >
                  Explore GitHub <span>↗</span>
                </a>
              </div>
            </article>
          </div>

          {/* All Projects Button */}
          <div className="mt-12 text-center" data-aos="fade-up">
            <a
              href="https://github.com/Aakash76k?tab=repositories"
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded-lg border border-cyan-500 px-7 py-3 font-semibold text-cyan-400 transition hover:bg-cyan-500 hover:text-gray-950"
            >
              Explore All Projects ↗
            </a>
          </div>
        </div>
      </section>

      {/* ================= MY SKILLS ================= */}
      <section id="skills" className="bg-gray-950 px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          {/* Heading */}
          <div className="mb-14 text-center" data-aos="fade-up">
            <p className="mb-3 font-semibold uppercase tracking-[0.3em] text-cyan-500">
              My Expertise
            </p>

            <h2 className="text-3xl font-extrabold sm:text-5xl">
              Technical <span className="text-cyan-500">Skills</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
              Technologies and tools I use to build modern web applications and
              explore AI-powered solutions.
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {/* Frontend */}
            <div
              data-aos="fade-up"
              className="rounded-2xl border border-gray-800 bg-gray-900 p-6 transition duration-300 hover:border-cyan-500/60 hover:shadow-lg hover:shadow-cyan-500/10"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-2xl">
                🎨
              </div>

              <h3 className="mb-5 text-xl font-bold">Frontend</h3>

              <div className="flex flex-wrap gap-2">
                {[
                  "HTML5",
                  "CSS3",
                  "JavaScript",
                  "React.js",
                  "Tailwind CSS",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-gray-300 transition hover:border-cyan-500 hover:text-cyan-400"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Backend */}
            <div
              data-aos="fade-up"
              data-aos-delay="100"
              className="rounded-2xl border border-gray-800 bg-gray-900 p-6 transition duration-300 hover:border-cyan-500/60 hover:shadow-lg hover:shadow-cyan-500/10"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-2xl">
                ⚙️
              </div>

              <h3 className="mb-5 text-xl font-bold">Backend</h3>

              <div className="flex flex-wrap gap-2">
                {["Node.js", "Express.js", "REST APIs", "MVC"].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-gray-300 transition hover:border-cyan-500 hover:text-cyan-400"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Database */}
            <div
              data-aos="fade-up"
              data-aos-delay="200"
              className="rounded-2xl border border-gray-800 bg-gray-900 p-6 transition duration-300 hover:border-cyan-500/60 hover:shadow-lg hover:shadow-cyan-500/10"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-2xl">
                🗄️
              </div>

              <h3 className="mb-5 text-xl font-bold">Database</h3>

              <div className="flex flex-wrap gap-2">
                {["MongoDB", "CRUD", "Query Operators", "JSON"].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-gray-300 transition hover:border-cyan-500 hover:text-cyan-400"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Generative AI */}
            <div
              data-aos="fade-up"
              data-aos-delay="300"
              className="rounded-2xl border border-gray-800 bg-gray-900 p-6 transition duration-300 hover:border-cyan-500/60 hover:shadow-lg hover:shadow-cyan-500/10"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-2xl">
                🤖
              </div>

              <h3 className="mb-5 text-xl font-bold">Generative AI</h3>

              <div className="flex flex-wrap gap-2">
                {[
                  "LLMs",
                  "AI APIs",
                  "Prompt Engineering",
                  "AI Integration",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-gray-300 transition hover:border-cyan-500 hover:text-cyan-400"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Note */}
          <div
            data-aos="fade-up"
            className="mt-10 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-6 text-center"
          >
            <p className="text-gray-300">
              Always learning, always building.
              <span className="ml-2 font-semibold text-cyan-400">
                Growing one project at a time.
              </span>
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
