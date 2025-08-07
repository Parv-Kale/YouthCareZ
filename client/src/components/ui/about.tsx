import { Lightbulb, HandHeart, TrendingUp, Sprout } from "lucide-react";
import profileImg from "@assets/_DSC2558_1753342902364.jpg";
import { FadeInUp, SlideInLeft, SlideInRight } from "./scroll-animations";

export default function About() {
  return (
    <section id="about" className="py-20 bg-slate-50 dark:bg-gray-800 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <SlideInLeft>
            <h2 className="text-4xl font-bold text-slate-800 dark:text-white mb-6">About our YouthCareZ Volunteers</h2>
            <h3 className="text-2xl font-semibold text-[var(--community-blue)] dark:text-blue-400 mb-4">Parv Kale</h3>
            <p className="text-lg text-slate-600 dark:text-gray-300 mb-6 leading-relaxed">
              Parv is passionate about giving back to the community and supporting education for underprivileged students. During a visit to Ahmednagar, India, he took the initiative to donate school supplies and volunteer at local public schools to make a meaningful impact. His app is designed to automatically make changes, review its work, and debug itself. He regularly checks the app for bugs and is currently working on adding payment processing features.
            </p>
            <p className="text-lg text-slate-600 dark:text-gray-300 mb-8 leading-relaxed">
              Using earnings from his part-time job, Parv donated a diverse collection of 25 books covering topics such as technology, AI, general knowledge, literature, stories, and atlases in multiple languages. These books were thoughtfully chosen to enrich learning and spark curiosity among students. He also provided art supplies to encourage creativity in their education.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start">
                <div className="bg-[var(--community-blue)] text-white p-2 rounded-lg mr-4 mt-1">
                  <Lightbulb className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 dark:text-white mb-1">Innovation</h4>
                  <p className="text-slate-600 dark:text-gray-300 text-sm">Creative solutions to community challenges</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-[var(--action-green)] text-white p-2 rounded-lg mr-4 mt-1">
                  <HandHeart className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 dark:text-white mb-1">Collaboration</h4>
                  <p className="text-slate-600 dark:text-gray-300 text-sm">Building bridges across communities</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-[var(--impact-red)] text-white p-2 rounded-lg mr-4 mt-1">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 dark:text-white mb-1">Impact</h4>
                  <p className="text-slate-600 dark:text-gray-300 text-sm">Measurable positive change</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-[var(--hope-amber)] text-white p-2 rounded-lg mr-4 mt-1">
                  <Sprout className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 dark:text-white mb-1">Sustainability</h4>
                  <p className="text-slate-600 dark:text-gray-300 text-sm">Long-term community development</p>
                </div>
              </div>
            </div>
            

          </SlideInLeft>
          
          <SlideInRight>
            <div className="flex justify-center">
              <div className="w-64 h-64 rounded-full overflow-hidden shadow-lg">
                <img 
                  src={profileImg} 
                  alt="Parv in blue suit" 
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </SlideInRight>
        </div>
      </div>
    </section>
  );
}
