import { Code2, Layers, Wrench, Heart } from 'lucide-react';
import { profileData } from '../data';

export default function Skills() {
  const { skills } = profileData;

  const skillGroups = [
    { icon: Code2, title: 'Languages', items: skills.languages, color: 'from-[#0B3D91] to-[#1E5FB4]' },
    { icon: Layers, title: 'Frameworks', items: skills.frameworks, color: 'from-[#1E5FB4] to-[#3B82F6]' },
    { icon: Wrench, title: 'Tools & Platforms', items: skills.tools, color: 'from-[#3B82F6] to-[#1E5FB4]' },
    { icon: Heart, title: 'Soft Skills', items: skills.soft, color: 'from-[#1E5FB4] to-[#0B3D91]' },
  ];

  return (
    <section id="skills" className="py-20 bg-[#EAF2FF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#0B3D91] mb-4">Skills & Technologies</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#3B82F6] to-[#1E5FB4] mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillGroups.map((group, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-3 bg-gradient-to-br ${group.color} rounded-lg text-white`}>
                  <group.icon size={24} />
                </div>
                <h3 className="text-2xl font-bold text-[#0B3D91]">{group.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-4 py-2 bg-gradient-to-br from-[#EAF2FF] to-white text-[#0B3D91] rounded-full text-sm font-medium border border-blue-200 hover:shadow-md hover:-translate-y-0.5 transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
