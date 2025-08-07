import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ProjectCardProps {
  image: string;
  category: string;
  title: string;
  description: string;
  location: string;
  volunteers: string;
  categoryColor: string;
}

function ProjectCard({ image, category, title, description, location, volunteers, categoryColor }: ProjectCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <img 
        src={image} 
        alt={title}
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <Badge className={`${categoryColor} text-white text-xs px-2 py-1 mb-3`}>
          {category}
        </Badge>
        <h3 className="text-xl font-semibold text-slate-800 mb-3">{title}</h3>
        <p className="text-slate-600 mb-4">{description}</p>
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-500">{location}</span>
          <span className="text-sm font-medium text-[var(--community-blue)]">{volunteers}</span>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const projects = [
    {
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      category: "Environmental",
      title: "Ocean Guardians Initiative",
      description: "Mobilizing coastal communities to protect marine ecosystems through beach cleanups, education, and sustainable practices.",
      location: "San Diego, CA",
      volunteers: "45 volunteers",
      categoryColor: "bg-[var(--action-green)]"
    },
    {
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      category: "Education",
      title: "Code for Tomorrow",
      description: "Teaching coding and digital literacy to underserved youth, opening doors to technology careers and digital opportunities.",
      location: "Austin, TX",
      volunteers: "32 volunteers",
      categoryColor: "bg-[var(--community-blue)]"
    },
    {
      image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      category: "Hunger Relief",
      title: "Nourish Communities",
      description: "Addressing food insecurity through community kitchens, food drives, and nutrition education programs.",
      location: "Detroit, MI",
      volunteers: "67 volunteers",
      categoryColor: "bg-[var(--impact-red)]"
    },
    {
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      category: "Housing",
      title: "Homes for Hope",
      description: "Building affordable housing and renovating homes for families in need, creating safe and stable communities.",
      location: "Phoenix, AZ",
      volunteers: "29 volunteers",
      categoryColor: "bg-[var(--hope-amber)]"
    },
    {
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      category: "Elder Care",
      title: "Bridge Generations",
      description: "Connecting youth with elderly community members through mentorship, technology training, and companionship programs.",
      location: "Portland, OR",
      volunteers: "41 volunteers",
      categoryColor: "bg-purple-500"
    },
    {
      image: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      category: "Reforestation",
      title: "Green Future Initiative",
      description: "Combating climate change through urban reforestation, sustainable gardening, and environmental education.",
      location: "Seattle, WA",
      volunteers: "58 volunteers",
      categoryColor: "bg-green-600"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Featured Projects</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Discover the amazing initiatives our volunteers are leading across the globe
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>

        <div className="text-center">
          <Button className="bg-[var(--community-blue)] hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200">
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
}
