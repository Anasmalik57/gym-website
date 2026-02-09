"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteData } from "@/data/data";
import { FiCheck } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

export default function Membership() {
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
                        { y: 100, opacity: 0 },
                        {
                            y: 0,
                            opacity: 1,
                            ease: "power3.out",
                            scrollTrigger: {
                                trigger: card,
                                start: "top 95%",
                                end: "top 75%",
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
        <section ref={sectionRef} id="membership" className="py-24 md:py-32 lg:py-40 bg-[var(--color-bg-secondary)]">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <h2 ref={headingRef} className="text-4xl md:text-6xl lg:text-8xl font-bold text-center mb-6 uppercase">
                    Join The <span className="text-[var(--color-accent)]">Movement</span>
                </h2>
                <p className="text-[var(--color-text-muted)] text-lg md:text-xl text-center max-w-2xl mx-auto mb-16 md:mb-24">
                    Choose the plan that fits your goals
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-8">
                    {siteData.membership.map((plan, i) => (
                        <div
                            key={plan.id}
                            ref={(el) => (cardsRef.current[i] = el)}
                            className={`relative p-8 md:p-10 border transition-all duration-500 group ${plan.popular
                                ? "border-[var(--color-accent)] bg-[var(--color-accent)]/5"
                                : "border-white/10 hover:border-white/30"
                                }`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[var(--color-accent)] text-white text-xs uppercase tracking-widest px-4 py-2">
                                    Most Popular
                                </div>
                            )}

                            <h3 className="text-2xl md:text-3xl font-bold mb-6 uppercase">{plan.tier}</h3>

                            <div className="flex items-baseline gap-1 mb-8">
                                <span className="text-4xl md:text-5xl lg:text-6xl font-bold">
                                    {plan.price}
                                </span>
                                <span className="text-[var(--color-text-muted)] text-lg">
                                    {plan.period}
                                </span>
                            </div>

                            <ul className="space-y-4 mb-10">
                                {plan.features.map((feature, j) => (
                                    <li key={j} className="flex items-center gap-3">
                                        <FiCheck className="text-[var(--color-accent)] flex-shrink-0" />
                                        <span className="text-[var(--color-text-muted)]">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <a
                                href={`https://api.whatsapp.com/send?phone=+919690170502&text=Hello%20${encodeURIComponent(siteData.brand.name)},%20I%20am%20interested%20in%20the%20${encodeURIComponent(plan.tier)}%20Membership%20plan%20priced%20at%20${encodeURIComponent(plan.price)}.`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`w-full block text-center py-4 text-sm uppercase tracking-widest font-semibold transition-all duration-300 ${plan.popular
                                    ? "bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-hover)]"
                                    : "border border-white/30 hover:bg-white hover:text-black"
                                    }`}
                            >
                                Get Started
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
