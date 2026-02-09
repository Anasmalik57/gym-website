"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteData } from "@/data/data";
import { FiArrowDown } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
    const sectionRef = useRef(null);
    const headingRef = useRef(null);
    const subheadingRef = useRef(null);
    const ctaRef = useRef(null);
    const imageRef = useRef(null);
    const overlayRef = useRef(null);
    const scrollIndicatorRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

            tl.fromTo(
                overlayRef.current,
                { scaleY: 1 },
                { scaleY: 0, duration: 1.2, transformOrigin: "top" }
            )
                .fromTo(
                    imageRef.current,
                    { scale: 1.2 },
                    { scale: 1, duration: 1.5 },
                    "-=1"
                )
                .fromTo(
                    headingRef.current.children,
                    { y: 100, opacity: 0 },
                    { y: 0, opacity: 1, stagger: 0.1, duration: 0.8 },
                    "-=0.8"
                )
                .fromTo(
                    subheadingRef.current,
                    { y: 30, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.6 },
                    "-=0.4"
                )
                .fromTo(
                    ctaRef.current,
                    { y: 20, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.5 },
                    "-=0.2"
                )
                .fromTo(
                    scrollIndicatorRef.current,
                    { opacity: 0 },
                    { opacity: 1, duration: 0.5 },
                    "-=0.2"
                );

            gsap.to(imageRef.current, {
                scale: 1.1,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: 1.5,
                },
            });

            gsap.to(headingRef.current, {
                y: -80,
                opacity: 0.3,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: 1,
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center" ref={sectionRef}>
            <div ref={overlayRef} className="absolute inset-0 bg-[var(--color-bg)] z-20" />

            <div className="absolute inset-0 z-0">
                <img
                    ref={imageRef}
                    src={siteData.images.hero}
                    alt="Gym Interior"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
            </div>

            <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
                <h1 ref={headingRef} className="text-5xl md:text-7xl lg:text-9xl font-bold leading-none tracking-tight mb-6 uppercase">
                    <span className="block overflow-hidden">
                        <span className="inline-block">{siteData.brand.name.split(" ")[0]}</span>
                    </span>
                    <span className="block overflow-hidden">
                        <span className="inline-block text-[var(--color-accent)]">
                            {siteData.brand.name.split(" ")[1]}
                        </span>
                    </span>
                </h1>
                <p ref={subheadingRef} className="text-lg md:text-xl lg:text-2xl text-[var(--color-text-muted)] font-light tracking-wide mb-10">
                    {siteData.brand.tagline}
                </p>
                <div ref={ctaRef}>
                    <a
                        href="#programs"
                        className="inline-block px-8 py-4 bg-[var(--color-accent)] text-white font-semibold uppercase tracking-wider text-sm hover:bg-[var(--color-accent-hover)] transition-colors duration-300"
                    >
                        Start Your Journey
                    </a>
                </div>
            </div>

            <div ref={scrollIndicatorRef} className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[var(--color-text-muted)]">
                <span className="text-xs uppercase tracking-widest">Scroll</span>
                <FiArrowDown className="text-xl animate-bounce" />
            </div>
        </section>
    );
}
