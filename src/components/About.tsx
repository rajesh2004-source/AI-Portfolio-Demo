import { Code, Heart, Target } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function About() {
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

  const principles = [
    {
      icon: Target,
      title: 'Clarity',
      description: 'Clear, maintainable code that speaks for itself',
    },
    {
      icon: Heart,
      title: 'Purpose',
      description: 'Building solutions that make a real impact',
    },
    {
      icon: Code,
      title: 'Focus',
      description: 'Dedicated to delivering excellence in every project',
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 bg-white relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-cyan-600"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              About Me
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                I'm a passionate <span className="font-semibold text-blue-600">MERN Stack Developer</span> with
                over <span className="font-semibold">2+ years</span> of hands-on experience in building
                dynamic, scalable web applications. My journey in software development has been
                driven by a commitment to creating seamless digital experiences.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                With <span className="font-semibold">5+ completed projects</span> under my belt, including
                full-stack e-commerce platforms and real-time health resource locators, I specialize
                in transforming complex requirements into elegant, user-friendly solutions.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                My expertise spans the entire development lifecycle, from backend architecture
                and API development to frontend design and deployment, with a special focus on
                creating robust e-commerce solutions.
              </p>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-8 shadow-2xl transform hover:scale-105 transition-transform duration-300">
                <div className="bg-white rounded-xl p-6 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                    <span className="text-slate-600 font-medium">Experience</span>
                    <span className="text-2xl font-bold text-blue-600">2+ Years</span>
                  </div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                    <span className="text-slate-600 font-medium">Projects</span>
                    <span className="text-2xl font-bold text-blue-600">5+</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600 font-medium">Specialty</span>
                    <span className="text-lg font-bold text-blue-600">MERN Stack</span>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-200 rounded-full blur-2xl opacity-50"></div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {principles.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <div
                  key={index}
                  className={`bg-gradient-to-br from-slate-50 to-blue-50 p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
                    isVisible ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="bg-gradient-to-br from-blue-600 to-cyan-600 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {principle.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
