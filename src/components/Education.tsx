import { GraduationCap, Award } from 'lucide-react';
import { profileData } from '../data';

export default function Education() {
  const { education } = profileData;

  return (
    <section id="education" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#0B3D91] mb-4">Education</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#3B82F6] to-[#1E5FB4] mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {education.map((edu, index) => (
            <div
              key={index}
              className="relative pl-8 pb-8 border-l-2 border-[#3B82F6] last:pb-0 group"
            >
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-gradient-to-br from-[#0B3D91] to-[#3B82F6] border-4 border-white shadow-lg group-hover:scale-110 transition-transform"></div>

              <div className="bg-gradient-to-br from-white to-[#EAF2FF] rounded-2xl p-6 shadow-lg border border-blue-100 hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="flex items-start justify-between mb-4 flex-wrap gap-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-br from-[#0B3D91] to-[#1E5FB4] rounded-lg text-white">
                      <GraduationCap size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#0B3D91]">{edu.degree}</h3>
                      <p className="text-[#475569] font-medium">{edu.institution}</p>
                    </div>
                  </div>
                  <span className="px-4 py-1 bg-[#0B3D91] text-white rounded-full text-sm font-medium">
                    {edu.period}
                  </span>
                </div>

                <div className="flex items-center gap-4 flex-wrap">
                  <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-blue-200">
                    <Award size={18} className="text-[#3B82F6]" />
                    <span className="font-semibold text-[#0B3D91]">{edu.score}</span>
                  </div>

                  {edu.achievement && (
                    <div className="px-4 py-2 bg-gradient-to-r from-[#3B82F6] to-[#1E5FB4] text-white rounded-lg text-sm font-medium">
                      {edu.achievement}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
