import { Briefcase, Award, Quote } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function Experience() {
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

  const testimonials = [
    {
      name: 'ABCD Enterprises',
      role: 'Owner',
      company: "Company Name",
      quote:
        ' delivered a platform that has been a huge asset to our business. His technical expertise and professionalism made the entire development process smooth and successful.',
      gradient: 'from-blue-600 to-cyan-600',
    },
    {
      name: 'PQRST Solutions',
      role: 'Director',
      company: 'Code Influencer ',
      quote:
        'An exceptional intern with strong skills in the MERN stack. Rajesh consistently demonstrated dedication, problem-solving abilities, and a genuine passion for software development.',
      gradient: 'from-cyan-600 to-teal-600',
    },
  ];

  const experience = [
    {
      title: 'MERN Stack Developer',
      type: 'Professional Experience',
      period: '2+ Years',
      description:
        'Specialized in building full-stack web applications with focus on e-commerce solutions, payment integration, and scalable architectures.',
      achievements: [
        'Successfully delivered 5+ production-ready projects',
        'Implemented secure payment gateway integrations',
        'Built real-time health resource locator platform',
        'Developed comprehensive e-commerce solutions',
      ],
    },
    {
      title: 'Software Engineering Intern',
      type: 'Code Influencer IT Solution LLP',
      period: 'Internship',
      description:
        'Gained hands-on experience in professional software development, working with the MERN stack and contributing to real-world projects.',
      achievements: [
        'Collaborated on team projects using Git',
        'Learned industry best practices and coding standards',
        'Developed RESTful APIs and frontend interfaces',
        'Participated in code reviews and agile workflows',
      ],
    },
  ];

  return (
    <section
      id="experience"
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
              Experience & Testimonials
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mb-4"></div>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Professional journey and client feedback
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {experience.map((exp, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 ${
                  isVisible ? 'opacity-100' : 'opacity-0'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="flex items-start space-x-4 mb-6">
                  <div className="bg-gradient-to-br from-blue-600 to-cyan-600 p-3 rounded-lg">
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-slate-800 mb-1">
                      {exp.title}
                    </h3>
                    <p className="text-blue-600 font-semibold">{exp.type}</p>
                    <p className="text-slate-500 text-sm">{exp.period}</p>
                  </div>
                </div>

                <p className="text-slate-600 leading-relaxed mb-6">
                  {exp.description}
                </p>

                <div className="space-y-3">
                  {exp.achievements.map((achievement, achievementIndex) => (
                    <div key={achievementIndex} className="flex items-start space-x-2">
                      <Award className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-600">{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-8">
            <h3 className="text-3xl font-bold text-center text-slate-800 mb-8">
              Client Testimonials
            </h3>
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 ${
                  isVisible ? 'opacity-100' : 'opacity-0'
                }`}
                style={{ transitionDelay: `${(index + 2) * 200}ms` }}
              >
                <div className="grid md:grid-cols-3">
                  <div className={`bg-gradient-to-br ${testimonial.gradient} p-8 flex flex-col justify-center`}>
                    <Quote className="w-12 h-12 text-white/30 mb-4" />
                    <h4 className="text-2xl font-bold text-white mb-2">
                      {testimonial.name}
                    </h4>
                    <p className="text-white/90 font-semibold mb-1">
                      {testimonial.role}
                    </p>
                    <p className="text-white/80">{testimonial.company}</p>
                  </div>
                  <div className="md:col-span-2 p-8 flex items-center">
                    <p className="text-lg text-slate-600 leading-relaxed italic">
                      "{testimonial.quote}"
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
