import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { useTheme } from "./theme-provider";
import logoPath from "@assets/logo_1752868869619.png";
import confetti from "canvas-confetti";

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    // Trigger animations after component mounts
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Use smaller offset for contact section to show Instagram username
      const headerOffset = sectionId === 'contact' ? 20 : 96;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleDonateClick = (event: React.MouseEvent) => {
    // Get button position relative to viewport
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    // Trigger confetti explosion from button position
    confetti({
      particleCount: 200,
      spread: 120,
      startVelocity: 60,
      origin: { x, y },
      ticks: 600, // Longer duration to let particles fall off screen
      gravity: 1.2, // Stronger gravity so particles fall naturally
      scalar: 1.2,
      drift: 0, // No horizontal drift, just natural fall
      colors: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff']
    });
  };

  return (
    <section id="home" className="relative">
      <div className="h-screen bg-[var(--community-blue)] dark:bg-gray-900 relative transition-colors duration-500">
        <div className="relative h-full flex flex-col items-center justify-center">
          <div className="text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto flex-1 flex flex-col justify-center">
            
            {/* Large Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: isLoaded ? 1 : 0, scale: isLoaded ? 1 : 0.8 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="mb-8"
            >
              <img 
                src={logoPath} 
                alt="YouthCareZ Logo" 
                className={`object-contain mx-auto mb-6 transition-all duration-500 ${
                  theme === 'dark' 
                    ? 'h-32 w-32 md:h-40 md:w-40 lg:h-48 lg:w-48' 
                    : 'h-48 w-48 md:h-64 md:w-64 lg:h-80 lg:w-80'
                }`}
              />
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 50 }}
              transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
            >
              Kindness at <span className="text-[var(--hope-amber)]">Work</span>
            </motion.h1>
            
            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 30 }}
              transition={{ duration: 1, delay: 1, ease: "easeOut" }}
              className="text-xl md:text-2xl lg:text-3xl text-gray-200 mb-8 leading-relaxed max-w-4xl mx-auto"
            >
              Do you believe every child deserves a quality education? Join our team of dedicated volunteers and help students succeed in reading, math, homework, or mentoring. Whether you're a student, teacher, or professional — your time and knowledge can make a lasting impact.
            </motion.p>

            {/* Donate Button */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 30 }}
              transition={{ duration: 1, delay: 1.4, ease: "easeOut" }}
              className="mb-12"
            >
              <Button 
                onClick={handleDonateClick}
                className="bg-[var(--action-green)] hover:bg-green-700 text-white px-8 py-4 rounded-lg font-medium text-lg transition-colors duration-200"
              >
                <Heart className="mr-3 h-5 w-5 text-white fill-current" />
                Donate Now
              </Button>
            </motion.div>
            
          </div>

          {/* Bottom Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 50 }}
            transition={{ duration: 1, delay: 1.8, ease: "easeOut" }}
            className="pb-12 px-4"
          >
            <div className="flex flex-wrap justify-center gap-8 md:gap-12">
              <button 
                onClick={() => scrollToSection('about')}
                className="text-white hover:text-[var(--hope-amber)] transition-all duration-300 px-6 py-3 text-xl font-medium border-b-2 border-transparent hover:border-[var(--hope-amber)] hover:scale-105 transform"
              >
                About Us
              </button>
              <button 
                onClick={() => scrollToSection('events')}
                className="text-white hover:text-[var(--hope-amber)] transition-all duration-300 px-6 py-3 text-xl font-medium border-b-2 border-transparent hover:border-[var(--hope-amber)] hover:scale-105 transform"
              >
                Event Gallery
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-white hover:text-[var(--hope-amber)] transition-all duration-300 px-6 py-3 text-xl font-medium border-b-2 border-transparent hover:border-[var(--hope-amber)] hover:scale-105 transform"
              >
                Contact Us
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}