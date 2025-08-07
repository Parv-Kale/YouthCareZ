import Navigation from "@/components/ui/navigation";
import Hero from "@/components/ui/hero";
import VolunteeringDonations from "@/components/ui/volunteering-donations";
import About from "@/components/ui/about";
import EventGallery from "@/components/ui/event-gallery";
import Contact from "@/components/ui/contact";
import Footer from "@/components/ui/footer";
import ThemeToggle from "@/components/ui/theme-toggle";

export default function Home() {
  return (
    <div className="font-sans bg-[var(--community-blue)] dark:bg-gray-900">
      <Navigation />
      <Hero />
      <VolunteeringDonations />
      <About />
      <EventGallery />
      <Contact />
      <Footer />
      <ThemeToggle />
    </div>
  );
}
