import { BookOpen, MapPin } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FadeInUp } from "./scroll-animations";
import medicalImg from "@assets/IMG_9002_1753376405196.jpg";
import hospitalImg from "@assets/project-7_1753344310625.jpg";
import schoolImg from "@assets/img2-6_1753342795785.jpg";
import schoolImg2 from "@assets/IMG_2052_1753346200601.jpg";
import schoolImg3 from "@assets/project-9-1_1753346164122.jpeg";
import schoolImg4 from "@assets/project-12_1753346230088.jpeg";
import schoolImg5 from "@assets/project-11_1753346278724.jpeg";
import schoolImg6 from "@assets/project-13_1753346605949.jpeg";
import schoolImg7 from "@assets/project-14_1753346605949.jpeg";
import schoolImg8 from "@assets/project-15_1753346605949.jpeg";

export default function EventGallery() {
  const events = [
    {
      id: 1,
      title: "Criti Care ICCU Multispeciality and Trauma Center, Airoli, Navi Mumbai",
      description: "I dedicated several weeks volunteering at Criti Care ICCU Multispeciality and Trauma Center in Airoli, Navi Mumbai.",
      image: medicalImg,
      location: "Airoli, Navi Mumbai"
    },
    {
      id: 2,
      title: "Saiswar Hospital LLP, Ghansoli, Navi Mumbai 400701",
      description: "I extended my volunteering efforts to Saiswar Hospital LLP in Ghansoli, Navi Mumbai. Over several weeks, I contributed to various aspects of hospital operations, including assisting in patient care, supporting the administrative team, and managing logistical tasks to ensure the hospital ran smoothly. This opportunity allowed me to observe healthcare professionals closely, gaining a better understanding of the demands and challenges of the medical field.",
      image: hospitalImg,
      location: "Ghansoli, Navi Mumbai"
    },
    {
      id: 3,
      title: "Zilla Parishad Primary School, Punatgaon",
      description: "I am passionate about giving back to my community and supporting education for underprivileged students. During my visit to Ahmednagar, India, I took the initiative to donate school supplies and volunteer my time at local public schools to make a meaningful impact.",
      image: schoolImg,
      location: "Ahmednagar, India"
    },
    {
      id: 4,
      title: "Pachegoan English School, Pachgoan, Taluka Newasa",
      description: "I am passionate about giving back to my community and supporting education for underprivileged students. During my visit to Ahmednagar, India, I took the initiative to donate school supplies and volunteer my time at local public schools to make a meaningful impact.",
      image: schoolImg3,
      location: "Pachgoan, Taluka Newasa"
    },
    {
      id: 5,
      title: "Zilla Parishad Primary School, Gonegaon",
      description: "I am passionate about giving back to my community and supporting education for underprivileged students. During my visit to Ahmednagar, India, I took the initiative to donate school supplies and volunteer my time at local public schools to make a meaningful impact.",
      image: schoolImg2,
      location: "Gonegaon, India"
    },
    {
      id: 6,
      title: "Ramkrishna School and Junior College, Khupti, Taluka Newasa",
      description: "I am passionate about giving back to my community and supporting education for underprivileged students. During my visit to Ahmednagar, India, I took the initiative to donate school supplies and volunteer my time at local public schools to make a meaningful impact.",
      image: schoolImg4,
      location: "Khupti, Taluka Newasa"
    },
    {
      id: 7,
      title: "Zilla Parishad Primary School, Sonai",
      description: "I am passionate about giving back to my community and supporting education for underprivileged students. During my visit to Ahmednagar, India, I took the initiative to donate school supplies and volunteer my time at local public schools to make a meaningful impact.",
      image: schoolImg5,
      location: "Sonai, India"
    },
    {
      id: 8,
      title: "Preparations for school supplies donations",
      description: "I am passionate about giving back to my community and supporting education for underprivileged students. During my visit to Ahmednagar, India, I took the initiative to donate school supplies and volunteer my time at local public schools to make a meaningful impact.",
      image: schoolImg6,
      location: "Ahmednagar, India"
    },
    {
      id: 9,
      title: "Volunteering and donations to Orphanage",
      description: "I strongly believe in supporting underserved communities and contributing to the well-being of children. My experience at Priscilla Children's Home in Digha, Airoli, Navi Mumbai, allowed me to make a meaningful difference in the lives of orphaned children.",
      image: schoolImg7,
      location: "Digha, Airoli, Navi Mumbai"
    },
    {
      id: 10,
      title: "Volunteered in Zions Bancorporation's paint-a-thon event and painted house at 2959 W Lemay Ave West Valley City, UT 84119 on June 11th, 2024",
      description: "I had the opportunity to participate in Zions Bancorporation's Paint-a-Thon event on June 11, 2024. This event brought together volunteers to make a tangible difference in the community by helping local homeowners in need. • Community Service: I contributed by painting a house located at 2959 W Lemay Ave, West Valley City, UT 84119. This effort aimed to revitalize the home, enhance its appearance, and provide a welcoming environment for its residents",
      image: schoolImg8,
      location: "West Valley City, UT"
    }
  ];

  return (
    <section id="events" className="py-20 bg-slate-50 dark:bg-gray-800 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 dark:text-white mb-4">Event Gallery</h2>
            <p className="text-xl text-slate-600 dark:text-gray-300 max-w-3xl mx-auto">
              Discover the meaningful volunteer experiences and community impact projects we've been part of
            </p>
          </div>
        </FadeInUp>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8">
          {events.map((event, index) => (
            <FadeInUp key={event.id} delay={index * 0.1}>
              <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-white dark:bg-gray-700 border-0 overflow-hidden">
              <div className="relative overflow-hidden">
                <img 
                  src={event.image} 
                  alt={event.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold text-slate-800 dark:text-white line-clamp-2 group-hover:text-[var(--community-blue)] dark:group-hover:text-blue-400 transition-colors duration-200">
                  {event.title}
                </CardTitle>
                
                <div className="flex items-center text-sm text-slate-500 dark:text-gray-400 mt-2">
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4" />
                    <span>{event.location}</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                <CardDescription className="text-slate-600 dark:text-gray-300 leading-relaxed line-clamp-4">
                  {event.description}
                </CardDescription>
                
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1 text-[var(--community-blue)]">
                      <BookOpen className="h-4 w-4" />
                      <span className="text-sm font-medium">Learn More</span>
                    </div>
                    <div className="w-2 h-2 bg-[var(--action-green)] rounded-full animate-pulse" />
                  </div>
                </div>
              </CardContent>
              </Card>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}