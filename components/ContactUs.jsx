"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiUser, FiPhone, FiHash, FiMessageSquare, FiClock, FiTarget, FiSend } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

export default function ContactUs() {
    const sectionRef = useRef(null);
    const headingRef = useRef(null);
    const formRef = useRef(null);
    const fieldsRef = useRef([]);
    const decorRef = useRef(null);

    const [formData, setFormData] = useState({
        fullName: "",
        whatsappNumber: "",
        age: "",
        interestedIn: "",
        bestTimeToCall: "",
        message: "",
    });

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Heading animation
            gsap.fromTo(
                headingRef.current.querySelectorAll("span"),
                { y: 100, opacity: 0, rotateX: -90 },
                {
                    y: 0,
                    opacity: 1,
                    rotateX: 0,
                    stagger: 0.1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: headingRef.current,
                        start: "top 85%",
                        end: "top 55%",
                        scrub: 1,
                    },
                }
            );

            // Form container animation
            gsap.fromTo(
                formRef.current,
                { scale: 0.9, opacity: 0 },
                {
                    scale: 1,
                    opacity: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: formRef.current,
                        start: "top 90%",
                        end: "top 65%",
                        scrub: 1,
                    },
                }
            );

            // Field stagger animation
            fieldsRef.current.forEach((field, i) => {
                if (field) {
                    gsap.fromTo(
                        field,
                        { x: i % 2 === 0 ? -50 : 50, opacity: 0 },
                        {
                            x: 0,
                            opacity: 1,
                            ease: "power3.out",
                            scrollTrigger: {
                                trigger: field,
                                start: "top 95%",
                                end: "top 80%",
                                scrub: 1,
                            },
                        }
                    );
                }
            });

            // Decorative elements animation
            gsap.to(decorRef.current.querySelectorAll(".decor-circle"), {
                scale: 1.2,
                opacity: 0.1,
                duration: 3,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                stagger: 0.5,
            });

            // Floating animation for decorative lines
            gsap.to(decorRef.current.querySelectorAll(".decor-line"), {
                y: -20,
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                stagger: 0.3,
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Data Submitted:", formData);
        alert("Form submitted! Check console for data.");
        setFormData({
            fullName: "",
            whatsappNumber: "",
            age: "",
            interestedIn: "",
            bestTimeToCall: "",
            message: "",
        });
    };

    const interestedOptions = [
        "Strength Training",
        "Cardio Rush",
        "Yoga Flow",
        "CrossFit",
        "Boxing",
        "Personal Training",
        "General Membership",
    ];

    const timeOptions = [
        "Morning (6 AM - 10 AM)",
        "Mid-Day (10 AM - 2 PM)",
        "Afternoon (2 PM - 6 PM)",
        "Evening (6 PM - 10 PM)",
    ];

    return (
        <section
            ref={sectionRef}
            id="contact"
            className="py-24 md:py-32 lg:py-40 bg-[var(--color-bg)] relative overflow-hidden min-h-screen"
        >
            {/* Decorative Elements */}
            <div ref={decorRef} className="absolute inset-0 pointer-events-none">
                <div className="decor-circle absolute top-20 left-10 w-64 h-64 bg-[var(--color-accent)]/10 rounded-full blur-3xl" />
                <div className="decor-circle absolute bottom-40 right-20 w-96 h-96 bg-[var(--color-accent)]/10 rounded-full blur-3xl" />
                <div className="decor-circle absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-accent)]/5 rounded-full blur-3xl" />

                <div className="decor-line absolute top-32 right-32 w-px h-32 bg-gradient-to-b from-transparent via-[var(--color-accent)]/30 to-transparent" />
                <div className="decor-line absolute bottom-40 left-20 w-px h-24 bg-gradient-to-b from-transparent via-[var(--color-accent)]/30 to-transparent" />
                <div className="decor-line absolute top-1/3 left-10 w-px h-40 bg-gradient-to-b from-transparent via-[var(--color-accent)]/20 to-transparent" />
            </div>

            <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
                {/* Heading */}
                <h2
                    ref={headingRef}
                    className="text-4xl md:text-6xl lg:text-8xl font-bold text-center mb-6 uppercase overflow-hidden"
                >
                    <span className="inline-block">Get</span>{" "}
                    <span className="inline-block text-[var(--color-accent)]">In Touch</span>
                </h2>
                <p className="text-[var(--color-text-muted)] text-lg md:text-xl text-center max-w-2xl mx-auto mb-16 md:mb-20">
                    Ready to transform? Fill out the form and we'll get back to you soon.
                </p>

                {/* Form Container */}
                <form
                    ref={formRef}
                    onSubmit={handleSubmit}
                    className="bg-[var(--color-bg-secondary)]/80 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-lg"
                >
                    {/* Grid Layout */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                        {/* Full Name */}
                        <div ref={(el) => (fieldsRef.current[0] = el)} className="relative group">
                            <label
                                htmlFor="fullName"
                                className="block text-sm text-[var(--color-text-muted)] mb-2 uppercase tracking-wider"
                            >
                                Full Name
                            </label>
                            <div className="relative">
                                <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] transition-colors duration-300" />
                                <input
                                    type="text"
                                    id="fullName"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    required
                                    className="w-full bg-[var(--color-bg)] border border-white/20 rounded-md pl-12 pr-4 py-4 text-white placeholder:text-white/30 focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20 focus:outline-none transition-all duration-300 hover:border-white/40"
                                />
                            </div>
                        </div>

                        {/* WhatsApp Number */}
                        <div ref={(el) => (fieldsRef.current[1] = el)} className="relative group">
                            <label
                                htmlFor="whatsappNumber"
                                className="block text-sm text-[var(--color-text-muted)] mb-2 uppercase tracking-wider"
                            >
                                WhatsApp Number
                            </label>
                            <div className="relative">
                                <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] transition-colors duration-300" />
                                <input
                                    type="tel"
                                    id="whatsappNumber"
                                    name="whatsappNumber"
                                    value={formData.whatsappNumber}
                                    onChange={handleChange}
                                    placeholder="+91 98765 43210"
                                    required
                                    className="w-full bg-[var(--color-bg)] border border-white/20 rounded-md pl-12 pr-4 py-4 text-white placeholder:text-white/30 focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20 focus:outline-none transition-all duration-300 hover:border-white/40"
                                />
                            </div>
                        </div>

                        {/* Age */}
                        <div ref={(el) => (fieldsRef.current[2] = el)} className="relative group">
                            <label
                                htmlFor="age"
                                className="block text-sm text-[var(--color-text-muted)] mb-2 uppercase tracking-wider"
                            >
                                Age
                            </label>
                            <div className="relative">
                                <FiHash className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] transition-colors duration-300" />
                                <input
                                    type="number"
                                    id="age"
                                    name="age"
                                    value={formData.age}
                                    onChange={handleChange}
                                    placeholder="Your age"
                                    required
                                    min="10"
                                    max="100"
                                    className="w-full bg-[var(--color-bg)] border border-white/20 rounded-md pl-12 pr-4 py-4 text-white placeholder:text-white/30 focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20 focus:outline-none transition-all duration-300 hover:border-white/40"
                                />
                            </div>
                        </div>

                        {/* Interested In */}
                        <div ref={(el) => (fieldsRef.current[3] = el)} className="relative group">
                            <label
                                htmlFor="interestedIn"
                                className="block text-sm text-[var(--color-text-muted)] mb-2 uppercase tracking-wider"
                            >
                                Interested In
                            </label>
                            <div className="relative">
                                <FiTarget className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] transition-colors duration-300 z-10 pointer-events-none" />
                                <select
                                    id="interestedIn"
                                    name="interestedIn"
                                    value={formData.interestedIn}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-[var(--color-bg)] border border-white/20 rounded-md pl-12 pr-10 py-4 text-white focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20 focus:outline-none transition-all duration-300 hover:border-white/40 appearance-none cursor-pointer"
                                >
                                    <option value="" className="bg-[var(--color-bg)]">Select a program</option>
                                    {interestedOptions.map((option) => (
                                        <option key={option} value={option} className="bg-[var(--color-bg)]">
                                            {option}
                                        </option>
                                    ))}
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] pointer-events-none">
                                    ▼
                                </div>
                            </div>
                        </div>

                        {/* Best Time to Call */}
                        <div ref={(el) => (fieldsRef.current[4] = el)} className="relative group md:col-span-2 lg:col-span-1">
                            <label
                                htmlFor="bestTimeToCall"
                                className="block text-sm text-[var(--color-text-muted)] mb-2 uppercase tracking-wider"
                            >
                                Best Time to Call
                            </label>
                            <div className="relative">
                                <FiClock className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] transition-colors duration-300 z-10 pointer-events-none" />
                                <select
                                    id="bestTimeToCall"
                                    name="bestTimeToCall"
                                    value={formData.bestTimeToCall}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-[var(--color-bg)] border border-white/20 rounded-md pl-12 pr-10 py-4 text-white focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20 focus:outline-none transition-all duration-300 hover:border-white/40 appearance-none cursor-pointer"
                                >
                                    <option value="" className="bg-[var(--color-bg)]">Select a time slot</option>
                                    {timeOptions.map((option) => (
                                        <option key={option} value={option} className="bg-[var(--color-bg)]">
                                            {option}
                                        </option>
                                    ))}
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] pointer-events-none">
                                    ▼
                                </div>
                            </div>
                        </div>

                        {/* Message */}
                        <div ref={(el) => (fieldsRef.current[5] = el)} className="relative group md:col-span-2">
                            <label
                                htmlFor="message"
                                className="block text-sm text-[var(--color-text-muted)] mb-2 uppercase tracking-wider"
                            >
                                Message / Query
                            </label>
                            <div className="relative">
                                <FiMessageSquare className="absolute left-4 top-4 text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] transition-colors duration-300" />
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tell us about your fitness goals..."
                                    rows="4"
                                    className="w-full bg-[var(--color-bg)] border border-white/20 rounded-md pl-12 pr-4 py-4 text-white placeholder:text-white/30 focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20 focus:outline-none transition-all duration-300 hover:border-white/40 resize-none"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div ref={(el) => (fieldsRef.current[6] = el)} className="mt-10">
                        <button
                            type="submit"
                            className="w-full cursor-pointer md:w-auto md:min-w-[300px] mx-auto flex items-center justify-center gap-3 bg-[var(--color-accent)] text-white py-4 px-12 font-bold uppercase tracking-wider text-sm rounded-md hover:bg-[var(--color-accent-hover)] transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-[var(--color-accent)]/30 active:scale-95 group"
                        >
                            <span>Send Message</span>
                            <FiSend className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}
