import { SiFacebook, SiX, SiInstagram, SiLinkedin } from "react-icons/si";
import { Heart } from "lucide-react";

export default function Footer() {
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

  return (
    <footer className="bg-slate-800 dark:bg-black text-white py-12 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">YouthCareZ</h3>
            <p className="text-gray-300 mb-6 max-w-md">
              Empowering young changemakers to create lasting positive impact in communities worldwide through service, leadership, and collaboration.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/youthcarez?igsh=MzRucnBtN2FtdWph&utm_source=qr" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors duration-200">
                <SiInstagram className="h-6 w-6" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('projects')}
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Our Projects
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('volunteer')}
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Get Involved
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('events')}
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Events
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
          

        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300 flex items-center justify-center">
            © 2025 YouthCareZ. All rights reserved. | Made with 
            <Heart className="h-4 w-4 text-red-500 mx-1" />
            for community impact.
          </p>
        </div>
      </div>
    </footer>
  );
}
