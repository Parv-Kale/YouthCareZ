import { useEffect, useRef, useState } from "react";
import { Users, ChartScatter, Heart, Globe } from "lucide-react";

interface StatisticProps {
  icon: React.ReactNode;
  value: string;
  label: string;
  color: string;
}

function Statistic({ icon, value, label, color }: StatisticProps) {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={elementRef}
      className={`text-center p-6 bg-gradient-to-br ${color} rounded-xl text-white transform hover:scale-105 transition-transform duration-200 ${
        isVisible ? 'animate-countUp' : 'opacity-0'
      }`}
    >
      <div className="mb-4">
        {icon}
      </div>
      <div className="text-4xl font-bold mb-2">{value}</div>
      <div className="opacity-90">{label}</div>
    </div>
  );
}

export default function Statistics() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Our Impact in Numbers</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            See how our youth-driven initiatives are creating positive change across communities
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Statistic
            icon={<Users className="text-4xl opacity-80 h-10 w-10 mx-auto" />}
            value="12,500+"
            label="Active Volunteers"
            color="from-[var(--community-blue)] to-blue-600"
          />
          
          <Statistic
            icon={<ChartScatter className="text-4xl opacity-80 h-10 w-10 mx-auto" />}
            value="850+"
            label="Completed Projects"
            color="from-[var(--action-green)] to-green-600"
          />
          
          <Statistic
            icon={<Heart className="text-4xl opacity-80 h-10 w-10 mx-auto" />}
            value="500K+"
            label="Lives Impacted"
            color="from-[var(--impact-red)] to-red-600"
          />
          
          <Statistic
            icon={<Globe className="text-4xl opacity-80 h-10 w-10 mx-auto" />}
            value="150+"
            label="Cities Reached"
            color="from-[var(--hope-amber)] to-yellow-600"
          />
        </div>
      </div>
    </section>
  );
}
