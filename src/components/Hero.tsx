import { Mail, Download, Briefcase, Github, Linkedin } from 'lucide-react';
import { profileData } from '../data';

export default function Hero() {
  const { personal } = profileData;

  return (
    <section id="home" className="min-h-screen flex items-center bg-gradient-to-br from-black via-[#1E5FB4] to-[#0B3D91] text-white pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-2">
             
              <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
                {personal.name}
              </h1>
              <h2 className="text-2xl md:text-3xl text-blue-200 font-medium">
                {personal.role}
              </h2>
            </div>

            <p className="text-lg text-blue-100 leading-relaxed max-w-xl">
              {personal.summary}
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#0B3D91] rounded-lg font-medium hover:bg-blue-50 transition-all hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#0B3D91]"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <Mail size={20} />
                Contact Me
              </a>

              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border-2 border-white text-white rounded-lg font-medium hover:bg-white hover:text-[#0B3D91] transition-all hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#0B3D91]"
              >
                <Briefcase size={20} />
                View Projects
              </a>

              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border-2 border-white text-white rounded-lg font-medium hover:bg-white hover:text-[#0B3D91] transition-all hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#0B3D91]"
                aria-label="Download CV"
              >
                <Download size={20} />
                Download CV
              </button>
            </div>

            <div className="flex gap-4 pt-4">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="GitHub Profile"
              >
                <Github size={24} />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={24} />
              </a>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#1E5FB4] flex items-center justify-center animate-float shadow-2xl">
                <div className="w-56 h-56 md:w-72 md:h-72 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                  <span className="text-6xl md:text-8xl font-bold text-white">
                    {personal.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
              </div>
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#1E5FB4] blur-3xl opacity-30 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
