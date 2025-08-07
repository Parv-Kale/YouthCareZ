import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Heart } from "lucide-react";
import logoPath from "@assets/logo_1752868869619.png";
import confetti from "canvas-confetti";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show navigation after scrolling down a bit (100px)
      const shouldShow = window.scrollY > 100;
      setIsVisible(shouldShow);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial scroll position
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Use smaller offset for contact section to show Instagram username
      const headerOffset = sectionId === 'contact' ? 20 : 60;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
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
    <nav 
      className={`bg-white dark:bg-gray-800 shadow-lg fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        isVisible ? 'transform translate-y-0 opacity-100' : 'transform -translate-y-full opacity-0'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center space-x-3">
              <img 
                src={logoPath} 
                alt="YouthCareZ Logo" 
                className="h-20 w-20 object-contain"
              />
              <h1 className="text-4xl font-bold text-[var(--community-blue)] dark:text-white transition-colors duration-500">YouthCareZ</h1>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button 
                onClick={() => scrollToSection('home')}
                className="text-slate-600 dark:text-gray-300 hover:text-[var(--community-blue)] dark:hover:text-blue-400 transition-colors duration-200 px-3 py-2 text-sm font-medium"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="text-slate-600 dark:text-gray-300 hover:text-[var(--community-blue)] dark:hover:text-blue-400 transition-colors duration-200 px-3 py-2 text-sm font-medium"
              >
                About Us
              </button>

              <button 
                onClick={() => scrollToSection('events')}
                className="text-slate-600 dark:text-gray-300 hover:text-[var(--community-blue)] dark:hover:text-blue-400 transition-colors duration-200 px-3 py-2 text-sm font-medium"
              >
                Event Gallery
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-slate-600 dark:text-gray-300 hover:text-[var(--community-blue)] dark:hover:text-blue-400 transition-colors duration-200 px-3 py-2 text-sm font-medium"
              >
                Contact Us
              </button>
              <Button 
                onClick={handleDonateClick}
                className="bg-[var(--action-green)] hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200">
                <Heart className="mr-2 h-4 w-4 text-white fill-current" />
                Donate Now
              </Button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-400 dark:text-gray-300 hover:text-gray-500 dark:hover:text-gray-400"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <button 
                onClick={() => scrollToSection('home')}
                className="block w-full text-left px-3 py-2 text-base font-medium text-slate-600 dark:text-gray-300 hover:text-[var(--community-blue)] dark:hover:text-blue-400 transition-colors duration-200"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="block w-full text-left px-3 py-2 text-base font-medium text-slate-600 dark:text-gray-300 hover:text-[var(--community-blue)] dark:hover:text-blue-400 transition-colors duration-200"
              >
                About Us
              </button>
              <button 
                onClick={() => scrollToSection('projects')}
                className="block w-full text-left px-3 py-2 text-base font-medium text-slate-600 dark:text-gray-300 hover:text-[var(--community-blue)] dark:hover:text-blue-400 transition-colors duration-200"
              >
                Latest Projects
              </button>
              <button 
                onClick={() => scrollToSection('events')}
                className="block w-full text-left px-3 py-2 text-base font-medium text-slate-600 dark:text-gray-300 hover:text-[var(--community-blue)] dark:hover:text-blue-400 transition-colors duration-200"
              >
                Event Gallery
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="block w-full text-left px-3 py-2 text-base font-medium text-slate-600 dark:text-gray-300 hover:text-[var(--community-blue)] dark:hover:text-blue-400 transition-colors duration-200"
              >
                Contact Us
              </button>
              <Button 
                onClick={handleDonateClick}
                className="w-full mt-2 bg-[var(--action-green)] hover:bg-green-700 text-white">
                <Heart className="mr-2 h-4 w-4 text-white fill-current" />
                Donate Now
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
