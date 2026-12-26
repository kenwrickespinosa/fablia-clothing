import Feature from "@/components/guest/landing-page/feature/feature";
import Footer from "@/components/guest/landing-page/footer/footer";
import ChatWidget from "@/components/guest/landing-page/hero/chat-widget/chat-widget";
import Hero from "@/components/guest/landing-page/hero/hero";
import Highlight from "@/components/guest/landing-page/highlight/highlight";
import Navbar from "@/components/guest/landing-page/navbar/navbar";
import Newsletter from "@/components/guest/landing-page/newsletter/newsletter";

export default function LandingPage() {
  return (
    <div>
      <Navbar />

      <main>
        <Hero />
        <Highlight />
        <Feature />
        <Newsletter />
      </main>

      <Footer />
      <ChatWidget />
    </div>
  );
}
