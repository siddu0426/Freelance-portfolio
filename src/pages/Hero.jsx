import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { Mail, Github, Linkedin } from "lucide-react";

const fadeUp = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } };

const NUM_PARTICLES = 18;

const Home = () => {
  const { scrollY } = useScroll();
  const blobARef = useRef(null);
  const blobBRef = useRef(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // Testimonials
  const testimonials = [
    {
      name: "SSG Developers",
      text: "Created a landing page for our business with clean and professional look.",
    },
    // {
    //   name: "Naveen Kumar",
    //   text: "Excellent UI/UX understanding. Highly recommended.",
    // },
  ];

  // Generate floating particles
  const particles = useMemo(() => {
    return new Array(NUM_PARTICLES).fill(0).map((_, i) => {
      const size = Math.round(6 + Math.random() * 28);
      const left = Math.round(Math.random() * 100);
      const top = Math.round(Math.random() * 120);
      const delay = (Math.random() * 10).toFixed(2);
      const duration = (6 + Math.random() * 8).toFixed(2);
      return { id: i, size, left, top, delay, duration };
    });
  }, []);

  // Parallax gradient blobs
  useEffect(() => {
    if (!blobARef.current || !blobBRef.current) return;
    return scrollY.onChange((y) => {
      const aX = y * 0.18;
      const aY = y * 0.12;
      const bX = y * -0.15;
      const bY = y * -0.10;

      blobARef.current.style.transform = `translate3d(${aX}px, ${aY}px, 0)`;
      blobBRef.current.style.transform = `translate3d(${bX}px, ${bY}px, 0)`;
    });
  }, [scrollY]);

  const handleMail = () => {
    const subject = encodeURIComponent(`Project Inquiry from ${name || "Client"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:siddharthamylavarapu@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen animated-gradient relative overflow-hidden">

      {/* Warm Glow Overlays */}
      <div className="absolute inset-0 gradient-overlay pointer-events-none -z-10"></div>

      {/* PARALLAX BLOBS */}
      <div
        ref={blobARef}
        className="blob blob-a"
      />
      <div
        ref={blobBRef}
        className="blob blob-b"
      />

      {/* FLOATING PARTICLES */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            top: `${p.top}%`,
            borderRadius: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}

      {/* HERO AREA */}
      <div className="hero-padding max-w-6xl mx-auto pt-28 pb-12 px-6 md:px-8">

        <motion.section
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-6xl font-heading font-semibold tracking-tight text-black">
            Siddhartha Mylavarapu
          </h1>

          <p className="mt-4 text-lg md:text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
            Web Developer & Web Designer — crafting fast, modern, conversion-focused
            websites for businesses and creators.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <a
              href="#contact"
              className="px-6 py-3 rounded-full bg-black text-white hover:opacity-90 transition"
            >
              Hire Me
            </a>
            <a
              href="#work"
              className="px-6 py-3 rounded-full border bg-white/40 hover:bg-white/60 transition"
            >
              View Work
            </a>
          </div>
        </motion.section>
      </div>

      <main className="max-w-6xl mx-auto p-6 md:p-8 relative z-10">

        {/* ---- SERVICES ---- */}
        <div className="h-px bg-gray-200 my-12"></div>

        <motion.section
          id="services"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-semibold text-center mb-8 tracking-tight">
            Services
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Modern, responsive websites", tag: "Web Dev" },
              { title: "UI/UX, Figma, clean design", tag: "Web Design" },
              { title: "Full site — design to deploy", tag: "E2E Setup" },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                viewport={{ once: true }}
                className="glass-card p-8 rounded-2xl"
              >
                <p className="text-xs text-gray-500 uppercase tracking-wide">
                  {s.tag}
                </p>
                <h3 className="mt-3 font-heading font-medium text-lg text-gray-900">
                  {s.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* ---- WORK ---- */}
        <div className="h-px bg-gray-200 my-12"></div>

        <motion.section
          id="work"
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-semibold text-center mb-8 tracking-tight">
            Work
          </h2>

          <motion.div
            className="glass-card p-8 rounded-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-heading font-semibold tracking-tight">
              SSG Developers
            </h3>

            <p className="mt-3 text-gray-700 leading-relaxed max-w-xl">
              A modern landing page created for a land consultancy business to
              expand their online presence.
            </p>

            <a
              href="https://ssgdevelopers.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-4 underline text-black"
            >
              Visit Project →
            </a>
          </motion.div>
        </motion.section>

        {/* ---- TESTIMONIALS ---- */}
        <div className="h-px bg-gray-200 my-12"></div>

        <motion.section
          id="testimonials"
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-semibold text-center mb-8 tracking-tight">
            Testimonials
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                className="glass-card p-6 rounded-2xl"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <p className="text-gray-700 leading-relaxed">“{t.text}”</p>
                <p className="font-heading font-medium mt-4">— {t.name}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* ---- CONTACT ---- */}
        <div className="h-px bg-gray-200 my-12"></div>

        <motion.section
          id="contact"
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-semibold text-center mb-8 tracking-tight">
            Contact
          </h2>

          <div className="glass-card p-8 max-w-2xl mx-auto rounded-2xl">
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 border rounded-lg mb-4 font-sans"
            />

            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border rounded-lg mb-4 font-sans"
            />

            <textarea
              rows="5"
              placeholder="Project details..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full p-3 border rounded-lg mb-4 font-sans"
            />

            <button
              onClick={handleMail}
              className="w-full py-3 rounded-full bg-black text-white hover:opacity-90 transition"
            >
              Send Message
            </button>
          </div>
        </motion.section>

        {/* ===== FOOTER ===== */}
<footer className="relative mt-24 pt-16 pb-10 border-t border-gray-200/60">

  {/* Soft glow behind footer */}
  <div className="absolute inset-0 -z-10 pointer-events-none"
    style={{
      background:
        "radial-gradient(circle at 50% 10%, rgba(255, 230, 170, 0.35), transparent 60%)"
    }}
  />

  <div className="max-w-6xl mx-auto px-6 md:px-8">

    {/* Top section */}
    <div className="flex flex-col md:flex-row items-center md:items-start justify-between">

      {/* Brand */}
      <div className="text-center md:text-left mb-10 md:mb-0">
        <h3 className="text-2xl font-heading font-semibold tracking-tight">Siddhartha Mylavarapu</h3>
        <p className="text-gray-600 mt-2 max-w-sm leading-relaxed">
          Web Developer & Web Designer crafting premium digital experiences for businesses.
        </p>
      </div>

      {/* Footer Links */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-center md:text-left">

        <div>
          <h4 className="font-heading font-semibold mb-3 text-gray-900">Explore</h4>
          <ul className="space-y-2 text-gray-600">
            <li><a href="/" className="hover:text-black transition">Home</a></li>
            <li><a href="#services" className="hover:text-black transition">Services</a></li>
            <li><a href="#work" className="hover:text-black transition">Work</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold mb-3 text-gray-900">Connect</h4>
          <ul className="space-y-2 text-gray-600">
            <li><a href="mailto:msvssiddhartha422006@gmail.com" className="hover:text-black transition">Email</a></li>
            <li><a href="https://www.linkedin.com/in/siddhartha-mylavarapu/" target="_blank" className="hover:text-black transition">LinkedIn</a></li>
            {/* <li><a href="https://github.com" target="_blank" className="hover:text-black transition">GitHub</a></li> */}
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold mb-3 text-gray-900">Business</h4>
          <ul className="space-y-2 text-gray-600">
            <li><a href="#contact" className="hover:text-black transition">Hire Me</a></li>
            <li><a href="/testimonials" className="hover:text-black transition">Testimonials</a></li>
            <li><a href="https://ssgdevelopers.vercel.app/" target="_blank" className="hover:text-black transition">Case Study</a></li>
          </ul>
        </div>

      </div>
    </div>

    {/* Divider */}
    <div className="mt-12 mb-6 h-px bg-gray-300/60"></div>

    {/* Bottom row */}
    <div className="flex flex-col md:flex-row items-center justify-between text-gray-600">

      <p className="text-sm mb-4 md:mb-0">
        © {new Date().getFullYear()} Siddharthamylavarapu. All rights reserved.
      </p>

      {/* Social Icons */}
      <div className="flex gap-5">
        <a href="mailto:msvssiddhartha422006@gmail.com" className="hover:opacity-70 transition">
          <Mail size={20} />
        </a>
        {/* <a href="https://github.com" target="_blank" className="hover:opacity-70 transition">
          <Github size={20} />
        </a> */}
        <a href="https://www.linkedin.com/in/siddhartha-mylavarapu/" target="_blank" className="hover:opacity-70 transition">
          <Linkedin size={20} />
        </a>
      </div>

    </div>
  </div>
</footer>

      </main>
    </div>
  );
};

export default Home;
