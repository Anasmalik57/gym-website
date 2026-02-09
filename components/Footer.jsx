"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteData } from "@/data/data";
import { FiMapPin, FiPhone, FiMail, FiInstagram, FiFacebook, FiYoutube } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
    const sectionRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                contentRef.current.children,
                { y: 60, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    stagger: 0.1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 85%",
                        end: "top 60%",
                        scrub: 1,
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <footer ref={sectionRef} className="py-16 md:py-24 bg-[var(--color-bg)] border-t border-white/10">
            <div ref={contentRef} className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8 mb-16">
                    <div className="lg:col-span-2">
                        <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 uppercase">
                            {siteData.brand.name.split(" ")[0]}
                            <span className="text-[var(--color-accent)]">
                                {" "}
                                {siteData.brand.name.split(" ")[1]}
                            </span>
                        </h3>
                        <p className="text-[var(--color-text-muted)] text-lg leading-relaxed max-w-md">
                            More than a gym. A community of warriors pushing limits and defying expectations every single day.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold uppercase tracking-wider mb-6">
                            Quick Links
                        </h4>
                        <ul className="space-y-4">
                            {["Programs", "Trainers", "Membership", "Contact"].map((link) => (
                                <li key={link}>
                                    <a
                                        href={`#${link.toLowerCase()}`}
                                        className="text-[var(--color-text-muted)] hover:text-white transition-colors"
                                    >
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold uppercase tracking-wider mb-6">
                            Contact
                        </h4>
                        <ul className="space-y-4 text-[var(--color-text-muted)]">
                            <li className="flex items-start gap-3">
                                <FiMapPin className="text-[var(--color-accent)] flex-shrink-0 mt-1" />
                                <span className="text-sm leading-relaxed">{siteData.brand.address}</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <FiPhone className="text-[var(--color-accent)]" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <FiMail className="text-[var(--color-accent)]" />
                                <span>info@resilientfitness.in</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 gap-6">
                    <p className="text-[var(--color-text-muted)] text-sm">
                        © {new Date().getFullYear()} {siteData.brand.name}. All rights reserved.
                    </p>

                    <div className="flex gap-4">
                        {[FiInstagram, FiFacebook, FiYoutube].map((Icon, i) => (
                            <a
                                key={i}
                                href="#"
                                className="w-10 h-10 flex items-center justify-center border border-white/20 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
                            >
                                <Icon />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
