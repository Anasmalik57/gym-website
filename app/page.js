import Hero from "@/components/Hero";
import About from "@/components/About";
import Programs from "@/components/Programs";
import Gallery from "@/components/Gallery";
import Trainers from "@/components/Trainers";
import Membership from "@/components/Membership";
import ContactUs from "@/components/ContactUs";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Navbar />
      <WhatsAppFloat />
      <main>
        <Hero />
        <About />
        <Programs />
        <Gallery />
        <Trainers />
        <Membership />
        <ContactUs />
      </main>
      <Footer />
    </>
  );
}
