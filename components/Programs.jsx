"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteData } from "@/data/data";
import { FiArrowRight } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

export default function Programs() {
    const sectionRef = useRef(null);
    const triggerRef = useRef(null);
    const containerRef = useRef(null);
    const headingRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                headingRef.current,
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: headingRef.current,
                        start: "top 85%",
                        end: "top 60%",
                        scrub: 1,
                    },
                }
            );

            const cards = containerRef.current.querySelectorAll(".program-card");
            const totalScroll = containerRef.current.scrollWidth - window.innerWidth;

            gsap.to(containerRef.current, {
                x: -totalScroll,
                ease: "none",
                scrollTrigger: {
                    trigger: triggerRef.current,
                    start: "top top",
                    end: () => `+=${totalScroll}`,
                    scrub: 1.5,
                    pin: true,
                    anticipatePin: 1,
                },
            });

            cards.forEach((card, i) => {
                gsap.fromTo(
                    card,
                    { opacity: 0.5, scale: 0.9 },
                    {
                        opacity: 1,
                        scale: 1,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: card,
                            containerAnimation: gsap.to(containerRef.current, {
                                x: -totalScroll,
                            }),
                            start: "left 80%",
                            end: "left 50%",
                            scrub: 1,
                        },
                    }
                );
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="programs" className="bg-[var(--color-bg)]">
            <div className="py-16 md:py-24 px-6 md:px-12">
                <h2 ref={headingRef} className="text-4xl md:text-6xl lg:text-8xl font-bold text-center mb-4 uppercase">
                    Our <span className="text-[var(--color-accent)]">Programs</span>
                </h2>
                <p className="text-[var(--color-text-muted)] text-lg md:text-xl text-center max-w-2xl mx-auto">
                    Choose your path to greatness
                </p>
            </div>

            <div ref={triggerRef} className="overflow-hidden">
                <div ref={containerRef} className="flex gap-8 px-6 md:px-12 py-8" style={{ width: "fit-content" }}>
                    {siteData.programs.map((program, i) => (
                        <div
                            key={program.id}
                            className="program-card relative w-[85vw] md:w-[60vw] lg:w-[40vw] h-[70vh] flex-shrink-0 overflow-hidden group cursor-pointer"
                        >
                            <img
                                src={siteData.images.programs[program.image]}
                                alt={program.title}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                                <span className="text-[var(--color-accent)] text-sm md:text-base uppercase tracking-widest mb-2 block">
                                    {program.subtitle}
                                </span>
                                <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 uppercase">
                                    {program.title}
                                </h3>
                                <div className="flex items-center gap-3 text-sm md:text-base uppercase tracking-wider opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                                    <span>Explore</span>
                                    <FiArrowRight className="text-xl" />
                                </div>
                            </div>

                            <div className="absolute top-6 right-6 md:top-8 md:right-8 text-6xl md:text-8xl font-bold text-white/10">
                                0{i + 1}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
