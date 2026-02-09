"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteData } from "@/data/data";

gsap.registerPlugin(ScrollTrigger);

export default function Gallery() {
    const sectionRef = useRef(null);
    const headingRef = useRef(null);
    const gridRef = useRef(null);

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

            const items = gridRef.current.querySelectorAll(".gallery-item");
            items.forEach((item, i) => {
                const speed = i % 2 === 0 ? -30 : 30;
                gsap.fromTo(
                    item,
                    { y: speed, opacity: 0.7 },
                    {
                        y: -speed,
                        opacity: 1,
                        ease: "none",
                        scrollTrigger: {
                            trigger: gridRef.current,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: 1.5,
                        },
                    }
                );
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="gallery"
            ref={sectionRef}
            className="py-24 md:py-32 lg:py-40 bg-[var(--color-bg-secondary)] overflow-hidden"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <h2 ref={headingRef} className="text-4xl md:text-6xl lg:text-8xl font-bold text-center mb-16 md:mb-24 uppercase">
                    Our <span className="text-[var(--color-accent)]">Space</span>
                </h2>

                <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                    {siteData.images.gallery.map((img, i) => (
                        <div
                            key={i}
                            className={`gallery-item relative overflow-hidden group cursor-pointer ${i === 0 || i === 5 ? "row-span-2" : ""
                                } ${i === 2 ? "col-span-2 md:col-span-1" : ""}`}
                        >
                            <div className={`relative ${i === 0 || i === 5 ? "h-full" : "aspect-square"}`}>
                                <img
                                    src={img}
                                    alt={`Gym facility ${i + 1}`}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
