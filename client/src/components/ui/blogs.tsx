import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, User, ArrowRight, Clock } from "lucide-react";

interface BlogCardProps {
  image: string;
  category: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  categoryColor: string;
}

function BlogCard({ image, category, title, excerpt, author, date, readTime, categoryColor }: BlogCardProps) {
  return (
    <article className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <img 
        src={image} 
        alt={title}
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <Badge className={`${categoryColor} text-white text-xs px-2 py-1`}>
            {category}
          </Badge>
          <span className="text-sm text-slate-500 flex items-center">
            <Clock className="h-3 w-3 mr-1" />
            {readTime}
          </span>
        </div>
        <h3 className="text-xl font-semibold text-slate-800 mb-3 hover:text-[var(--community-blue)] transition-colors duration-200">
          {title}
        </h3>
        <p className="text-slate-600 mb-4 line-clamp-3">{excerpt}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center text-sm text-slate-500">
            <User className="h-4 w-4 mr-1" />
            <span className="mr-3">{author}</span>
            <Calendar className="h-4 w-4 mr-1" />
            <span>{date}</span>
          </div>
          <Button variant="ghost" size="sm" className="text-[var(--community-blue)] hover:text-blue-700 p-0">
            Read More
            <ArrowRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </div>
    </article>
  );
}

export default function Blogs() {
  const blogPosts = [
    {
      image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      category: "Community Impact",
      title: "How Youth Volunteers Are Transforming Local Communities",
      excerpt: "Discover the incredible stories of young changemakers who are making a real difference in their neighborhoods through innovative community service projects and grassroots initiatives.",
      author: "Sarah Johnson",
      date: "March 10, 2024",
      readTime: "5 min read",
      categoryColor: "bg-[var(--community-blue)]"
    },
    {
      image: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      category: "Environmental Action",
      title: "Green Initiatives: Youth-Led Environmental Projects Making Waves",
      excerpt: "From urban gardens to coastal cleanups, young environmental activists are leading the charge in creating sustainable solutions for a healthier planet.",
      author: "Michael Chen",
      date: "March 8, 2024",
      readTime: "4 min read",
      categoryColor: "bg-[var(--action-green)]"
    },
    {
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      category: "Education & Tech",
      title: "Digital Divide: Teaching Technology Skills to Bridge the Gap",
      excerpt: "Young tech enthusiasts are helping bridge the digital divide by teaching coding and digital literacy skills to underserved communities across the country.",
      author: "Emily Rodriguez",
      date: "March 5, 2024",
      readTime: "6 min read",
      categoryColor: "bg-[var(--impact-red)]"
    },
    {
      image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      category: "Social Justice",
      title: "Youth Voices: Advocating for Change in Local Policy",
      excerpt: "How young activists are using their voices to influence local policy decisions and create lasting change in their communities through advocacy and civic engagement.",
      author: "David Kim",
      date: "March 3, 2024",
      readTime: "7 min read",
      categoryColor: "bg-[var(--hope-amber)]"
    },
    {
      image: "https://images.unsplash.com/photo-1591795051047-8b8c3a7b7c5d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      category: "Mental Health",
      title: "Breaking the Silence: Youth Mental Health Awareness Campaigns",
      excerpt: "Young mental health advocates are creating safe spaces and awareness campaigns to address the growing mental health crisis among their peers.",
      author: "Jessica Taylor",
      date: "February 28, 2024",
      readTime: "5 min read",
      categoryColor: "bg-purple-500"
    },
    {
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      category: "Global Impact",
      title: "From Local to Global: Youth Initiatives with Worldwide Reach",
      excerpt: "Explore how local youth-led initiatives are scaling up to create global impact, connecting communities across borders through shared values and common goals.",
      author: "Alex Thompson",
      date: "February 25, 2024",
      readTime: "8 min read",
      categoryColor: "bg-indigo-500"
    }
  ];

  return (
    <section id="blogs" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Latest Stories & Insights</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Read inspiring stories, learn from experiences, and stay updated with the latest trends in youth-led community service
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {blogPosts.map((post, index) => (
            <BlogCard key={index} {...post} />
          ))}
        </div>

        <div className="text-center">
          <Button className="bg-[var(--community-blue)] hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200">
            View All Articles
          </Button>
        </div>
      </div>
    </section>
  );
}