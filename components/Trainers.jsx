"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteData } from "@/data/data";
import { FiInstagram } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

export default function Trainers() {
    const sectionRef = useRef(null);
    const headingRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                headingRef.current,
                { y: 60, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: headingRef.current,
                        start: "top 85%",
                        end: "top 60%",
                        scrub: 1,
                    },
                }
            );

            cardsRef.current.forEach((card, i) => {
                if (card) {
                    gsap.fromTo(
                        card,
                        { y: 80, opacity: 0 },
                        {
                            y: 0,
                            opacity: 1,
                            ease: "power3.out",
                            scrollTrigger: {
                                trigger: card,
                                start: "top 90%",
                                end: "top 70%",
                                scrub: 1,
                            },
                        }
                    );
                }
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="trainers"
            ref={sectionRef}
            className="py-24 md:py-32 lg:py-40 bg-[var(--color-bg)]"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <h2 ref={headingRef} className="text-4xl md:text-6xl lg:text-8xl font-bold text-center mb-16 md:mb-24 uppercase">
                    Meet The <span className="text-[var(--color-accent)]">Elite</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                    {siteData.trainers.map((trainer, i) => (
                        <div
                            key={trainer.id}
                            ref={(el) => (cardsRef.current[i] = el)}
                            className="group relative overflow-hidden cursor-pointer"
                        >
                            <div className="relative aspect-[3/4] overflow-hidden">
                                <img
                                    src={siteData.images.trainers[trainer.image]}
                                    alt={trainer.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                    <h3 className="text-2xl md:text-3xl font-bold mb-2 uppercase">
                                        {trainer.name}
                                    </h3>
                                    <p className="text-[var(--color-accent)] text-sm md:text-base uppercase tracking-wider mb-4">
                                        {trainer.specialty}
                                    </p>
                                    <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                        <a
                                            href="#"
                                            className="w-10 h-10 flex items-center justify-center border border-white/30 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
                                        >
                                            <FiInstagram />
                                        </a>
                                    </div>
                                </div>
                            </div>

                            <div className="absolute top-4 right-4 md:top-6 md:right-6 text-5xl md:text-7xl font-bold text-white/10">
                                0{i + 1}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
