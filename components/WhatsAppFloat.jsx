"use client";
import { useEffect, useState, useRef } from "react";
import { gsap } from "gsap";
import { FaWhatsapp } from "react-icons/fa";
import { siteData } from "@/data/data";

export default function WhatsAppFloat() {
    const [isVisible, setIsVisible] = useState(false);
    const iconRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (isVisible) {
            gsap.fromTo(
                iconRef.current,
                { scale: 0, opacity: 0, y: 20 },
                { scale: 1, opacity: 1, y: 0, duration: 0.5, ease: "back.out(1.7)" }
            );
        }
    }, [isVisible]);

    const whatsappUrl = `https://api.whatsapp.com/send?phone=+919690170502&text=Hello%20${siteData.brand.name.replace(/\s/g, "%20")},%20I%20need%20your%20service`;

    if (!isVisible) return null;

    return (
        <a
            ref={iconRef}
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-8 right-8 z-[100] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
        >
            <FaWhatsapp className="text-3xl" />
            <span className="absolute right-full mr-4 bg-white text-black px-4 py-2 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg">
                Chat with {siteData.brand.name}
            </span>
        </a>
    );
}
