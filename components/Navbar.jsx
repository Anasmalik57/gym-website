"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteData } from "@/data/data";
import { FiMenu, FiX } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

function NavLink({ link }) {
  const linkRef = useRef(null);
  const lineRef = useRef(null);

  const handleMouseEnter = () => {
    gsap.to(lineRef.current, {
      scaleX: 1,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(lineRef.current, {
      scaleX: 0,
      duration: 0.3,
      ease: "power2.in",
    });
  };

  return (
    <a
      ref={linkRef}
      href={`#${link.toLowerCase()}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative text-sm uppercase tracking-wider text-[var(--color-text-muted)] hover:text-white transition-colors py-2"
    >
      {link}
      <span
        ref={lineRef}
        className="absolute bottom-0 left-0 w-full h-[2px] bg-[var(--color-accent)] origin-left"
        style={{ transform: "scaleX(0)" }}
      />
    </a>
  );
}

export default function Navbar() {
  const navRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 1.5 }
      );
    });

    return () => ctx.revert();
  }, []);

  const navLinks = ["About", "Programs", "Gallery", "Trainers", "Membership", "Contact"];

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
        ? "bg-[var(--color-bg)]/90 backdrop-blur-md py-4"
        : "bg-transparent py-6"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="/" className="text-2xl md:text-3xl font-bold uppercase">
          {siteData.brand.name.split(" ")[0]}
          <span className="text-[var(--color-accent)]">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink key={link} link={link} />
          ))}
          <a
            href="#membership"
            className="px-6 py-3 bg-[var(--color-accent)] text-black font-semibold text-sm uppercase tracking-wider hover:bg-[var(--color-accent-hover)] transition-colors"
          >
            Join Now
          </a>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-2xl"
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[var(--color-bg)]/95 backdrop-blur-lg border-t border-white/10">
          <div className="px-6 py-8 flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className="text-lg uppercase tracking-wider"
              >
                {link}
              </a>
            ))}
            <a
              href="#membership"
              onClick={() => setIsOpen(false)}
              className="px-6 py-4 bg-[var(--color-accent)] text-black font-semibold text-center uppercase tracking-wider"
            >
              Join Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
