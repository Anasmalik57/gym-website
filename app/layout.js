import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata = {
  title: "Resilient Fitness | Defy Your Limits",
  description: "Transform your body and mind at Resilient Fitness. Premium gym experience in Roorkee with world-class trainers and equipment.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${outfit.variable} ${inter.variable} antialiased font-[var(--font-outfit)] bg-[var(--color-bg)] text-[var(--color-text)] overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
