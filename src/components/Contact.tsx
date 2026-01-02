import { Mail, Linkedin, Github, Send, MapPin } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function Contact() {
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

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email',
      value: '@gmail.com',
      link: '@gmail.com',
      gradient: 'from-blue-600 to-cyan-600',
    },
    {
      icon: Linkedin,
      title: 'LinkedIn',
      value: '',
      link: 'https://linkedin.com',
      gradient: 'from-cyan-600 to-teal-600',
    },
    {
      icon: Github,
      title: 'GitHub',
      value: '',
      link: 'https://github.com',
      gradient: 'from-teal-600 to-green-600',
    },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-20 bg-white relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-cyan-600"></div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-cyan-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`transition-all duration-1000 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Get In Touch
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mb-4"></div>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Have a project in mind or want to collaborate? I'd love to hear from you!
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <a
                  key={index}
                  href={method.link}
                  target={method.link.startsWith('http') ? '_blank' : undefined}
                  rel={method.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={`bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 ${
                    isVisible ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className={`bg-gradient-to-br ${method.gradient} w-16 h-16 rounded-xl flex items-center justify-center mb-6 mx-auto`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 text-center mb-2">
                    {method.title}
                  </h3>
                  <p className="text-slate-600 text-center break-all">
                    {method.value}
                  </p>
                </a>
              );
            })}
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-1">
              <div className="bg-white rounded-2xl p-8 md:p-12">
                <div className="text-center mb-8">
                  <h3 className="text-3xl font-bold text-slate-800 mb-4">
                    Let's Work Together
                  </h3>
                  <p className="text-slate-600">
                    Whether you have a project in mind, need a full-stack developer, or just want to connect,
                    I'm always open to discussing new opportunities.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-gradient-to-br from-slate-50 to-blue-50 p-6 rounded-xl">
                    <h4 className="font-bold text-slate-800 mb-3">What I Offer</h4>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">✓</span>
                        Full-stack MERN development
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">✓</span>
                        E-commerce solutions
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">✓</span>
                        API development & integration
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">✓</span>
                        Payment gateway setup
                      </li>
                    </ul>
                  </div>

                  <div className="bg-gradient-to-br from-slate-50 to-blue-50 p-6 rounded-xl">
                    <h4 className="font-bold text-slate-800 mb-3">Response Time</h4>
                    <p className="text-slate-600 mb-4">
                      I typically respond to all inquiries within 24 hours. Feel free to reach out via
                      any of the contact methods above.
                    </p>
                    <div className="flex items-center text-slate-600">
                      <MapPin className="w-5 h-5 mr-2 text-blue-600" />
                      <span>Available for remote work</span>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <a
                    href="gmail.com"
                    className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300"
                  >
                    <Send className="w-5 h-5" />
                    <span>Send an Email</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <p className="text-slate-600 text-lg">
              Looking forward to creating something amazing together!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
