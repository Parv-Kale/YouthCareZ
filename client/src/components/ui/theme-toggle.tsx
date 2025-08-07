import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Heart, MoreHorizontal } from "lucide-react";
import { useTheme } from "./theme-provider";
import { useState } from "react";
import confetti from "canvas-confetti";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const [isExpanded, setIsExpanded] = useState(false);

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
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Action Buttons */}
      <div className={`flex flex-col items-center space-y-3 mb-3 transition-all duration-300 ${
        isExpanded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'
      }`}>
        <motion.button
          onClick={toggleTheme}
          className="bg-blue-500 hover:bg-blue-600 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center w-14 h-14"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.1 }}
          title="Toggle Theme"
        >
          <div className="flex items-center justify-center relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={theme}
                initial={{ scale: 0, rotate: -180, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                exit={{ scale: 0, rotate: 180, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {theme === "light" ? (
                  <Moon className="h-5 w-5" />
                ) : (
                  <Sun className="h-5 w-5" />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.button>

        <motion.button
          onClick={() => scrollToSection('contact')}
          className="bg-orange-500 hover:bg-orange-600 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center w-14 h-14"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.1 }}
          title="Get Help"
        >
          <div className="text-xl font-bold text-white flex items-center justify-center">?</div>
        </motion.button>
        
        <motion.button
          onClick={handleDonateClick}
          className="bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center w-14 h-14"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.1 }}
          title="Donate Now"
        >
          <Heart className="h-5 w-5" />
        </motion.button>
      </div>

      {/* Main Menu Button */}
      <motion.button
        onClick={() => setIsExpanded(!isExpanded)}
        className="bg-white dark:bg-gray-800 text-gray-800 dark:text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 border border-gray-200 dark:border-gray-600 flex items-center justify-center"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.1 }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        aria-label="Toggle menu"
      >
        <MoreHorizontal className="h-6 w-6" />
      </motion.button>
    </div>
  );
}