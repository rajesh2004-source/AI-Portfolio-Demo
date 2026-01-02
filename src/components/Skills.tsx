import { Code, Database, Server, Layers, ShoppingCart, CreditCard } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skillCategories = [
    {
      icon: Layers,
      title: 'Full-Stack Development',
      color: 'from-blue-600 to-cyan-600',
      skills: ['MongoDB', 'Express.js', 'React', 'Node.js', 'TypeScript'],
    },
    {
      icon: ShoppingCart,
      title: 'E-Commerce Solutions',
      color: 'from-cyan-600 to-teal-600',
      skills: ['Product Management', 'Cart Systems', 'Order Processing', 'User Authentication'],
    },
    {
      icon: Server,
      title: 'Backend & APIs',
      color: 'from-teal-600 to-green-600',
      skills: ['RESTful APIs', 'JWT', 'Middleware', 'Error Handling', 'Data Validation'],
    },
    {
      icon: Database,
      title: 'Database Management',
      color: 'from-green-600 to-emerald-600',
      skills: ['MongoDB', 'Schema Design', 'Mongoose', 'Data Modeling', 'Query Optimization'],
    },
    {
      icon: CreditCard,
      title: 'Payment Integration',
      color: 'from-emerald-600 to-blue-600',
      skills: ['Razorpay', 'Payment Gateway', 'Transaction Security', 'Order Verification'],
    },
    {
      icon: Code,
      title: 'Development Tools',
      color: 'from-blue-600 to-cyan-600',
      skills: ['Git', 'VS Code', 'Postman', 'Chrome DevTools', 'npm/yarn'],
    },
  ];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Skills & Expertise
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mb-4"></div>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              A comprehensive toolkit for building modern, scalable web applications
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <div
                  key={index}
                  className={`bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden ${
                    isVisible ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className={`bg-gradient-to-r ${category.color} p-6`}>
                    <div className="flex items-center space-x-3">
                      <div className="bg-white/20 backdrop-blur-sm p-3 rounded-lg">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-white">
                        {category.title}
                      </h3>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-3 py-1.5 bg-gradient-to-r from-slate-100 to-blue-50 text-slate-700 rounded-full text-sm font-medium hover:scale-105 transition-transform duration-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-16 bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-center mb-8 text-slate-800">
              Technical Proficiency
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { name: 'MERN Stack', level: 90 },
                { name: 'E-Commerce Development', level: 85 },
                { name: 'API Development', level: 88 },
                { name: 'Database Design', level: 82 },
              ].map((tech, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold text-slate-700">{tech.name}</span>
                    <span className="text-blue-600 font-bold">{tech.level}%</span>
                  </div>
                  <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: isVisible ? `${tech.level}%` : '0%',
                        transitionDelay: `${index * 100}ms`,
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
