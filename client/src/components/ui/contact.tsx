import { MapPin, Phone, Mail } from "lucide-react";
import { SiInstagram } from "react-icons/si";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 dark:text-white mb-4">Get in Touch</h2>
          <p className="text-xl text-slate-600 dark:text-gray-300 max-w-3xl mx-auto mb-6">
            Ready to start your community impact journey? We're here to help you get involved
          </p>
          <p className="text-lg text-slate-500 dark:text-gray-400 font-medium">
            For all questions and inquiries, please contact us using any of the methods below
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="text-center">
            <h3 className="text-3xl font-semibold text-slate-800 dark:text-white mb-16">Contact Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-20">
              <div className="flex flex-col items-center group">
                <div className="bg-[var(--community-blue)] text-white p-8 rounded-xl mb-6 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-12 cursor-pointer shadow-lg"
                     onClick={() => window.open('https://maps.google.com/?q=11637+S+Chalk+Creek+Way+South+Jordan+UT+84009', '_blank')}>
                  <MapPin className="h-10 w-10" />
                </div>
                <div className="text-center">
                  <h4 className="font-semibold text-slate-800 dark:text-white mb-4 text-2xl">Headquarters</h4>
                  <p className="text-slate-600 dark:text-gray-300 text-lg leading-relaxed hover:text-[var(--community-blue)] dark:hover:text-blue-400 cursor-pointer transition-colors duration-200"
                     onClick={() => window.open('https://maps.google.com/?q=11637+S+Chalk+Creek+Way+South+Jordan+UT+84009', '_blank')}>11637 S Chalk Creek Way<br />South Jordan, UT 84009</p>
                </div>
              </div>
              
              <div className="flex flex-col items-center group">
                <div className="bg-[var(--action-green)] text-white p-8 rounded-xl mb-6 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-12 cursor-pointer shadow-lg"
                     onClick={() => window.open('tel:385-977-3315', '_self')}>
                  <Phone className="h-10 w-10" />
                </div>
                <div className="text-center">
                  <h4 className="font-semibold text-slate-800 dark:text-white mb-4 text-2xl">Phone</h4>
                  <p className="text-slate-600 dark:text-gray-300 text-lg hover:text-[var(--action-green)] dark:hover:text-green-400 cursor-pointer transition-colors duration-200" 
                     onClick={() => window.open('tel:385-977-3315', '_self')}>385-977-3315</p>
                </div>
              </div>
              
              <div className="flex flex-col items-center group">
                <div className="bg-[var(--impact-red)] text-white p-8 rounded-xl mb-6 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-12 cursor-pointer shadow-lg"
                     onClick={() => window.open('mailto:parvkale16@gmail.com', '_self')}>
                  <Mail className="h-10 w-10" />
                </div>
                <div className="text-center">
                  <h4 className="font-semibold text-slate-800 dark:text-white mb-4 text-2xl">Email</h4>
                  <p className="text-slate-600 dark:text-gray-300 text-lg hover:text-[var(--impact-red)] dark:hover:text-red-400 cursor-pointer transition-colors duration-200"
                     onClick={() => window.open('mailto:parvkale16@gmail.com', '_self')}>parvkale16@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <h4 className="font-semibold text-slate-800 dark:text-white mb-10 text-3xl">Follow Us</h4>
              <div className="flex justify-center">
                <div className="flex flex-col items-center">
                  <a href="https://www.instagram.com/youthcarez?igsh=MzRucnBtN2FtdWph&utm_source=qr" 
                     target="_blank" 
                     rel="noopener noreferrer" 
                     className="bg-pink-600 text-white p-8 rounded-xl hover:bg-pink-700 transition-all duration-200 hover:scale-110 hover:rotate-12 transform group shadow-lg mb-6">
                    <SiInstagram className="h-10 w-10" />
                  </a>
                  <div className="text-center">
                    <h4 className="font-semibold text-slate-800 dark:text-white mb-4 text-2xl">Instagram</h4>
                    <p className="text-slate-600 dark:text-gray-300 text-lg hover:text-pink-600 dark:hover:text-pink-400 cursor-pointer transition-colors duration-200"
                       onClick={() => window.open('https://www.instagram.com/youthcarez?igsh=MzRucnBtN2FtdWph&utm_source=qr', '_blank')}>@youthcarez</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}