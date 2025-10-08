import { Briefcase, Users } from 'lucide-react';
import { profileData } from '../data';

export default function Experience() {
  const { experience, roles, certifications } = profileData;

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#0B3D91] mb-4">Experience & Roles</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#3B82F6] to-[#1E5FB4] mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-[#0B3D91] mb-6">Professional Experience</h3>
            {experience.map((exp, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-[#EAF2FF] rounded-2xl p-6 shadow-lg border border-blue-100 hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-br from-[#0B3D91] to-[#1E5FB4] rounded-lg text-white flex-shrink-0">
                    <Briefcase size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2 flex-wrap gap-2">
                      <div>
                        <h4 className="text-xl font-bold text-[#0B3D91]">{exp.role}</h4>
                        <p className="text-[#475569] font-medium">{exp.company}</p>
                      </div>
                      <span className="px-3 py-1 bg-[#0B3D91] text-white rounded-full text-sm font-medium">
                        {exp.duration}
                      </span>
                    </div>
                    <p className="text-[#475569] leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              </div>
            ))}

            <h3 className="text-2xl font-bold text-[#0B3D91] mb-6 pt-8">Certifications</h3>
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-[#EAF2FF] rounded-2xl p-6 shadow-lg border border-blue-100 hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <h4 className="text-lg font-bold text-[#0B3D91] mb-2">{cert.title}</h4>
                <p className="text-[#475569]">{cert.description}</p>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-[#0B3D91] mb-6">Leadership Roles</h3>
            {roles.map((role, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-[#EAF2FF] rounded-2xl p-6 shadow-lg border border-blue-100 hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-br from-[#1E5FB4] to-[#3B82F6] rounded-lg text-white flex-shrink-0">
                    <Users size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2 flex-wrap gap-2">
                      <h4 className="text-xl font-bold text-[#0B3D91]">{role.title}</h4>
                      <span className="px-3 py-1 bg-[#0B3D91] text-white rounded-full text-sm font-medium">
                        {role.period}
                      </span>
                    </div>
                    <p className="text-[#475569] leading-relaxed">{role.description}</p>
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
