import { ExternalLink, ShoppingBag, Heart } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function Projects() {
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

  const projects = [
    {
      icon: ShoppingBag,
      title: "Project Name",
      category: 'E-Commerce Platform',
      description:
        'A comprehensive full-stack MERN e-commerce solution featuring product management, shopping cart, secure payment integration with Razorpay, and an intuitive admin dashboard.',
      technologies: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Razorpay'],
      gradient: 'from-blue-600 to-cyan-600',
      features: [
        'Product catalog with categories',
        'Shopping cart and checkout',
        'Razorpay payment integration',
        'Order management system',
        'Admin dashboard',
        'User authentication',
      ],
    },
    {
      icon: Heart,
      title: 'Project Name',
      category: 'Health Resource Locator',
      description:
        'Real-time health resource platform connecting donors and recipients. Features location-based search, inventory management, and emergency request handling for life-saving blood donations.',
      technologies: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Maps API'],
      gradient: 'from-rose-600 to-pink-600',
      features: [
        'Real-time blood inventory',
        'Location-based donor search',
        'Emergency request system',
        'Donor/recipient profiles',
        'Blood drive management',
        'Notification system',
      ],
    },
  ];

  return (
    <section
      id="projects"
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
              Featured Projects
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mb-4"></div>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Real-world applications showcasing expertise in full-stack development
            </p>
          </div>

          <div className="space-y-12">
            {projects.map((project, index) => {
              const Icon = project.icon;
              return (
                <div
                  key={index}
                  className={`bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                    isVisible ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <div className="grid md:grid-cols-5 gap-0">
                    <div className={`md:col-span-2 bg-gradient-to-br ${project.gradient} p-8 md:p-12 flex flex-col justify-center relative overflow-hidden`}>
                      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>

                      <div className="relative z-10">
                        <div className="bg-white/20 backdrop-blur-sm w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm font-semibold rounded-full mb-4">
                          {project.category}
                        </span>
                        <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                          {project.title}
                        </h3>
                        <p className="text-white/90 text-lg leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                    </div>

                    <div className="md:col-span-3 p-8 md:p-12">
                      <div className="mb-8">
                        <h4 className="text-xl font-bold text-slate-800 mb-4">
                          Key Features
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {project.features.map((feature, featureIndex) => (
                            <div
                              key={featureIndex}
                              className="flex items-start space-x-2"
                            >
                              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-slate-600">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-xl font-bold text-slate-800 mb-4">
                          Technologies
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, techIndex) => (
                            <span
                              key={techIndex}
                              className={`px-4 py-2 bg-gradient-to-r ${project.gradient} text-white rounded-lg font-semibold text-sm hover:scale-105 transition-transform duration-200`}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">
                Interested in working together?
              </h3>
              <p className="text-lg mb-6 text-white/90">
                I'm always open to discussing new projects and opportunities
              </p>
              <a
                href="#contact"
                className="inline-block px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:scale-105 transition-transform duration-300"
              >
                Let's Connect
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
