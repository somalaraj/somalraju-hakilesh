import { Code, Zap, Users } from 'lucide-react';
import { profileData } from '../data';

export default function About() {
  const { personal } = profileData;

  const highlights = [
    { icon: Code, title: 'Clean Code', description: 'Writing maintainable and scalable solutions' },
    { icon: Zap, title: 'Fast Learner', description: 'Quickly adapting to new technologies' },
    { icon: Users, title: 'Team Player', description: 'Collaborating effectively with peers' },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#0B3D91] mb-4">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#3B82F6] to-[#1E5FB4] mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-[#475569] leading-relaxed">
              {personal.summary}
            </p>

            <p className="text-lg text-[#475569] leading-relaxed">
              Currently pursuing B.Tech in Information Technology with a strong academic record and hands-on experience in full-stack development. I'm passionate about creating impactful digital solutions that solve real-world problems.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div>
                <p className="text-sm text-[#475569] mb-1">Name</p>
                <p className="font-semibold text-[#0B3D91]">{personal.name}</p>
              </div>
              <div>
                <p className="text-sm text-[#475569] mb-1">Email</p>
                <p className="font-semibold text-[#0B3D91] text-sm break-all">{personal.email}</p>
              </div>
              <div>
                <p className="text-sm text-[#475569] mb-1">Phone</p>
                <p className="font-semibold text-[#0B3D91]">{personal.phone}</p>
              </div>
              <div>
                <p className="text-sm text-[#475569] mb-1">Location</p>
                <p className="font-semibold text-[#0B3D91]">India</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-6 bg-gradient-to-br from-[#EAF2FF] to-white rounded-2xl border border-blue-100 hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="p-3 bg-gradient-to-br from-[#0B3D91] to-[#1E5FB4] rounded-lg text-white flex-shrink-0">
                  <item.icon size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-[#0B3D91] text-lg mb-1">{item.title}</h3>
                  <p className="text-[#475569]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
