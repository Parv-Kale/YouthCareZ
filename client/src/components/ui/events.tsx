import { Button } from "@/components/ui/button";
import { Clock, MapPin, Users, Ticket, GraduationCap } from "lucide-react";

interface EventCardProps {
  month: string;
  day: string;
  category: string;
  title: string;
  description: string;
  time: string;
  location: string;
  extra?: string;
  buttonText: string;
  buttonColor: string;
  dateColor: string;
  categoryColor: string;
}

function EventCard({ 
  month, 
  day, 
  category, 
  title, 
  description, 
  time, 
  location, 
  extra, 
  buttonText, 
  buttonColor, 
  dateColor,
  categoryColor 
}: EventCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className={`${dateColor} text-white text-center p-3 rounded-lg`}>
          <div className="text-sm font-medium">{month}</div>
          <div className="text-2xl font-bold">{day}</div>
        </div>
        <span className={`${categoryColor} text-white text-xs px-2 py-1 rounded-full`}>
          {category}
        </span>
      </div>
      <h3 className="text-xl font-semibold text-slate-800 mb-2">{title}</h3>
      <p className="text-slate-600 mb-4">{description}</p>
      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-slate-500">
          <Clock className="mr-2 h-4 w-4" />
          <span>{time}</span>
        </div>
        <div className="flex items-center text-sm text-slate-500">
          <MapPin className="mr-2 h-4 w-4" />
          <span>{location}</span>
        </div>
        {extra && (
          <div className="flex items-center text-sm text-slate-500">
            {extra.includes('spots') ? (
              <Users className="mr-2 h-4 w-4" />
            ) : extra.includes('$') ? (
              <Ticket className="mr-2 h-4 w-4" />
            ) : (
              <GraduationCap className="mr-2 h-4 w-4" />
            )}
            <span>{extra}</span>
          </div>
        )}
      </div>
      <Button className={`w-full ${buttonColor} text-white py-2 rounded-lg font-medium transition-colors duration-200`}>
        {buttonText}
      </Button>
    </div>
  );
}

export default function Events() {
  const events = [
    {
      month: "MAR",
      day: "15",
      category: "Community Service",
      title: "Spring Community Cleanup",
      description: "Join us for a city-wide cleanup initiative focusing on parks, waterways, and community spaces.",
      time: "9:00 AM - 2:00 PM",
      location: "Central Park, Downtown",
      extra: "25 spots available",
      buttonText: "Register Now",
      buttonColor: "bg-[var(--community-blue)] hover:bg-blue-700",
      dateColor: "bg-[var(--community-blue)]",
      categoryColor: "bg-[var(--action-green)]"
    },
    {
      month: "MAR",
      day: "22",
      category: "Fundraiser",
      title: "Youth Impact Gala",
      description: "Annual fundraising gala celebrating our achievements and supporting future community projects.",
      time: "6:00 PM - 10:00 PM",
      location: "Grand Ballroom, City Center",
      extra: "$75 per person",
      buttonText: "Buy Tickets",
      buttonColor: "bg-[var(--impact-red)] hover:bg-red-700",
      dateColor: "bg-[var(--impact-red)]",
      categoryColor: "bg-[var(--hope-amber)]"
    },
    {
      month: "APR",
      day: "05",
      category: "Training",
      title: "Volunteer Leadership Workshop",
      description: "Comprehensive training for aspiring project leaders and community organizers.",
      time: "10:00 AM - 4:00 PM",
      location: "YouthCareZ HQ",
      extra: "Certificate provided",
      buttonText: "Apply Now",
      buttonColor: "bg-[var(--action-green)] hover:bg-green-700",
      dateColor: "bg-[var(--action-green)]",
      categoryColor: "bg-[var(--community-blue)]"
    }
  ];

  return (
    <section id="events" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Upcoming Events</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Join us at our next community events and volunteer activities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, index) => (
            <EventCard key={index} {...event} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Button className="bg-slate-600 hover:bg-slate-700 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200">
            View Full Calendar
          </Button>
        </div>
      </div>
    </section>
  );
}
