import { Button } from "@/components/ui/button";
import { Clock, Users, UserPlus, Calendar } from "lucide-react";

export default function Volunteer() {
  return (
    <section id="volunteer" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Join Our Mission</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Find volunteer opportunities that match your passion and skills
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <div className="flex items-center mb-6">
              <div className="bg-[var(--action-green)] text-white p-3 rounded-lg mr-4">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-800">Flexible Volunteering</h3>
                <p className="text-slate-600">Contribute on your schedule</p>
              </div>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center text-slate-600">
                <div className="w-2 h-2 bg-[var(--action-green)] rounded-full mr-3"></div>
                Weekend project participation
              </li>
              <li className="flex items-center text-slate-600">
                <div className="w-2 h-2 bg-[var(--action-green)] rounded-full mr-3"></div>
                Remote support opportunities
              </li>
              <li className="flex items-center text-slate-600">
                <div className="w-2 h-2 bg-[var(--action-green)] rounded-full mr-3"></div>
                Short-term commitment options
              </li>
              <li className="flex items-center text-slate-600">
                <div className="w-2 h-2 bg-[var(--action-green)] rounded-full mr-3"></div>
                Skills-based volunteering
              </li>
            </ul>
            <Button className="w-full bg-[var(--action-green)] hover:bg-green-700 text-white py-3 rounded-lg font-medium transition-colors duration-200">
              Explore Opportunities
            </Button>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg">
            <div className="flex items-center mb-6">
              <div className="bg-[var(--community-blue)] text-white p-3 rounded-lg mr-4">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-800">Leadership Programs</h3>
                <p className="text-slate-600">Lead your own initiatives</p>
              </div>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center text-slate-600">
                <div className="w-2 h-2 bg-[var(--community-blue)] rounded-full mr-3"></div>
                Project leadership training
              </li>
              <li className="flex items-center text-slate-600">
                <div className="w-2 h-2 bg-[var(--community-blue)] rounded-full mr-3"></div>
                Mentorship opportunities
              </li>
              <li className="flex items-center text-slate-600">
                <div className="w-2 h-2 bg-[var(--community-blue)] rounded-full mr-3"></div>
                Community organizing skills
              </li>
              <li className="flex items-center text-slate-600">
                <div className="w-2 h-2 bg-[var(--community-blue)] rounded-full mr-3"></div>
                Grant writing workshops
              </li>
            </ul>
            <Button className="w-full bg-[var(--community-blue)] hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors duration-200">
              Apply for Leadership
            </Button>
          </div>
        </div>

        <div className="bg-gradient-to-r from-[var(--community-blue)] to-[var(--action-green)] rounded-xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to Make a Difference?</h3>
          <p className="text-lg mb-6 opacity-90">Join thousands of young changemakers in your community</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-[var(--community-blue)] hover:bg-gray-100 px-6 py-3 rounded-lg font-medium transition-colors duration-200">
              <UserPlus className="mr-2 h-5 w-5" />
              Sign Up Today
            </Button>
            <Button 
              variant="outline" 
              className="border-2 border-white text-white hover:bg-white hover:text-[var(--community-blue)] px-6 py-3 rounded-lg font-medium transition-colors duration-200 bg-transparent"
            >
              <Calendar className="mr-2 h-5 w-5" />
              Attend Orientation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
