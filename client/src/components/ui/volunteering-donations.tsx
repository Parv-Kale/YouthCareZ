import { Heart, BookOpen, Users, Globe } from "lucide-react";
import { FadeInUp, SlideInLeft, SlideInRight } from "./scroll-animations";

export default function VolunteeringDonations() {
  return (
    <section className="py-20 bg-white dark:bg-gray-900 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 dark:text-white mb-6">Volunteering and Donations</h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-lg text-slate-600 dark:text-gray-300 leading-relaxed">
                Under our volunteering and donation efforts, we've contributed 25 educational books covering a range of topics including technology, artificial intelligence, general knowledge, literature, stories, and world atlases to underfunded public schools. In addition, a variety of art supplies were donated to support creative learning in these schools. We also donated $50 worth of nutritious and essential food supplies to an orphanage in India, helping to provide for the well-being of children in need.
              </p>
            </div>
          </div>
        </FadeInUp>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <FadeInUp delay={0.1}>
            <div className="text-center">
              <div className="bg-[var(--community-blue)] text-white p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-2">Passionate Giving</h3>
              <p className="text-slate-600 dark:text-gray-300 text-sm">
                Committed to making a difference through dedicated volunteer work and charitable contributions
              </p>
            </div>
          </FadeInUp>
          
          <FadeInUp delay={0.2}>
            <div className="text-center">
              <div className="bg-[var(--action-green)] text-white p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-2">Education Support</h3>
              <p className="text-slate-600 dark:text-gray-300 text-sm">
                Providing essential school supplies and educational resources to students in need
              </p>
            </div>
          </FadeInUp>
          
          <FadeInUp delay={0.3}>
            <div className="text-center">
              <div className="bg-[var(--impact-red)] text-white p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-2">Community Impact</h3>
              <p className="text-slate-600 dark:text-gray-300 text-sm">
                Working directly with local public schools to create lasting positive change
              </p>
            </div>
          </FadeInUp>
          
          <FadeInUp delay={0.4}>
            <div className="text-center">
              <div className="bg-[var(--hope-amber)] text-white p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-2">Global Reach</h3>
              <p className="text-slate-600 dark:text-gray-300 text-sm">
                Extending our mission across borders to support communities worldwide
              </p>
            </div>
          </FadeInUp>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <SlideInLeft>
            <div className="bg-gradient-to-br from-[var(--community-blue)] to-blue-600 text-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 group">
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-blue-100 leading-relaxed">
                We're here to spark real change in the lives of kids — walking with them through every stage of life. And we're all about bringing people together to help make it happen.
              </p>
            </div>
          </SlideInLeft>
          
          <SlideInRight>
            <div className="bg-gradient-to-br from-[var(--action-green)] to-green-600 text-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 group">
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-green-100 leading-relaxed">
                We're here to help kids and families in need build better lives — with support like education, healthy food, medical care, and job opportunities — all so they can grow and thrive for the long run.
              </p>
            </div>
          </SlideInRight>
        </div>
      </div>
    </section>
  );
}