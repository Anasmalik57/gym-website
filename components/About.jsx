"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteData } from "@/data/data";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
    const sectionRef = useRef(null);
    const headingRef = useRef(null);
    const textLinesRef = useRef([]);
    const imageRef = useRef(null);
    const statsRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                headingRef.current,
                { x: -100, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 80%",
                        end: "top 50%",
                        scrub: 1,
                    },
                }
            );

            textLinesRef.current.forEach((line, i) => {
                if (line) {
                    gsap.fromTo(
                        line,
                        { opacity: 0.2 },
                        {
                            opacity: 1,
                            ease: "none",
                            scrollTrigger: {
                                trigger: line,
                                start: "top 85%",
                                end: "top 60%",
                                scrub: 1,
                            },
                        }
                    );
                }
            });

            gsap.fromTo(
                imageRef.current,
                { scale: 1.2, opacity: 0 },
                {
                    scale: 1,
                    opacity: 1,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: imageRef.current,
                        start: "top 90%",
                        end: "top 50%",
                        scrub: 1.5,
                    },
                }
            );

            gsap.fromTo(
                statsRef.current.children,
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    stagger: 0.15,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: statsRef.current,
                        start: "top 85%",
                        end: "top 60%",
                        scrub: 1,
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const textLines = [
        "We don't just build bodies.",
        "We forge unbreakable minds.",
        "Every rep is a step toward the person you're meant to become.",
    ];

    const stats = [
        { value: "5000+", label: "Members Strong" },
        { value: "15+", label: "Expert Trainers" },
        { value: "50+", label: "Weekly Classes" },
    ];

    return (
        <section id="about" ref={sectionRef} className="relative min-h-screen py-24 md:py-32 lg:py-40 overflow-hidden bg-[var(--color-bg-secondary)]">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                    <div className="order-2 lg:order-1">
                        <h2 ref={headingRef} className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight mb-10 uppercase">
                            The Resilient
                            <span className="text-[var(--color-accent)]"> Mindset</span>
                        </h2>

                        <div className="space-y-6">
                            {textLines.map((line, i) => (
                                <p
                                    key={i}
                                    ref={(el) => (textLinesRef.current[i] = el)}
                                    className="text-xl md:text-2xl lg:text-3xl font-light text-[var(--color-text-muted)] leading-relaxed"
                                >
                                    {line}
                                </p>
                            ))}
                        </div>

                        <div ref={statsRef} className="flex flex-wrap gap-8 md:gap-12 mt-14">
                            {stats.map((stat, i) => (
                                <div key={i} className="text-center">
                                    <span className="block text-4xl md:text-5xl font-bold text-[var(--color-accent)]">
                                        {stat.value}
                                    </span>
                                    <span className="block text-sm md:text-base text-[var(--color-text-muted)] uppercase tracking-wider mt-2">
                                        {stat.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="order-1 lg:order-2 relative">
                        <div className="relative overflow-hidden aspect-[4/5] lg:aspect-[3/4]">
                            <img
                                ref={imageRef}
                                src={siteData.images.about}
                                alt="Training at Resilient Fitness"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-secondary)] via-transparent to-transparent" />
                        </div>
                        <div className="absolute -bottom-8 -left-8 w-24 h-24 md:w-32 md:h-32 border-4 border-[var(--color-accent)] hidden lg:block" />
                    </div>
                </div>
            </div>
        </section>
    );
}
