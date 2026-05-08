export const dynamic = "force-dynamic";
import Header from "@/components/Header";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      {/* Sticky navigation with theme toggle and active-section highlighting */}
      <Header />

      <main className="relative">
        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        {/* Full-viewport intro with animated name, title, CTA buttons, social
            links, stats, and a scroll-down indicator */}
        <Hero />

        {/* ── About ────────────────────────────────────────────────────────── */}
        {/* Profile photo, bio, highlight cards (experience / location /
            availability), and resume download CTA */}
        <About />

        {/* ── Skills ───────────────────────────────────────────────────────── */}
        {/* Three-column categorised tech-stack grid (Frontend / Backend /
            Tools & DevOps) with proficiency dots and staggered reveal */}
        <Skills />

        {/* ── Projects ─────────────────────────────────────────────────────── */}
        {/* Filterable project cards with image, description, tech tags, and
            links to live demo / GitHub / detail page */}
        <Projects />

        {/* ── Contact ──────────────────────────────────────────────────────── */}
        {/* Two-column layout: contact info + social links on the left,
            validated contact form with loading / success / error states on
            the right */}
        <Contact />
      </main>

      {/* Site-wide footer with social links, copyright, and back-to-top */}
      <Footer />
    </>
  );
}
