import { ExternalLink, Github, Database } from 'lucide-react';
import { profileData } from '../data';

export default function Projects() {
  const { projects } = profileData;

  return (
    <section id="projects" className="py-20 bg-[#EAF2FF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#0B3D91] mb-4">Featured Projects</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#3B82F6] to-[#1E5FB4] mx-auto rounded-full"></div>
          <p className="mt-4 text-lg text-[#475569]">A showcase of my recent development work</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-xl border border-blue-100 overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-2 group"
            >
              <div className="h-48 bg-gradient-to-br from-[#0B3D91] via-[#1E5FB4] to-[#3B82F6] relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-white text-center p-6">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <Database size={32} />
                    </div>
                    <h3 className="text-2xl text-white font-bold">{project.title}</h3>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B3D91]/50 to-transparent"></div>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-[#475569] leading-relaxed">{project.description}</p>

                {project.database && (
                  <div className="flex items-center gap-2 text-sm text-[#0B3D91]">
                    <Database size={16} />
                    <span className="font-medium">{project.database}</span>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-gradient-to-br from-[#EAF2FF] to-white text-[#0B3D91] rounded-full text-xs font-medium border border-blue-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 pt-4">
                  <a
                    href={project.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#0B3D91] to-[#1E5FB4] text-white rounded-lg font-medium hover:shadow-lg transition-all hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2"
                  >
                    <ExternalLink size={18} />
                    View Project
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white text-[#0B3D91] border-2 border-[#0B3D91] rounded-lg font-medium hover:bg-[#0B3D91] hover:text-white transition-all hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2"
                  >
                    <Github size={18} />
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
