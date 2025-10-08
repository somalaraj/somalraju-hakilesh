import { Mail, Phone, Github, Linkedin, Send } from 'lucide-react';
import { profileData } from '../data';

export default function Contact() {
  const { personal } = profileData;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const subject = formData.get('subject') as string;
    const message = formData.get('message') as string;

    window.location.href = `mailto:${personal.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  };

  const contactMethods = [
    { icon: Mail, label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
    { icon: Phone, label: 'Phone', value: personal.phone, href: `tel:${personal.phone}` },
    { icon: Github, label: 'GitHub', value: 'somalaraj', href: personal.github },
    { icon: Linkedin, label: 'LinkedIn', value: 'somalaraj', href: personal.linkedin },
  ];

  return (
    <section id="contact" className="py-20 bg-[#EAF2FF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#0B3D91] mb-4">Get In Touch</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#3B82F6] to-[#1E5FB4] mx-auto rounded-full"></div>
          <p className="mt-4 text-lg text-[#475569]">Let's discuss your project or opportunity</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-[#0B3D91] mb-6">Contact Information</h3>
              <div className="space-y-4">
                {contactMethods.map((method, index) => (
                  <a
                    key={index}
                    href={method.href}
                    target={method.href.startsWith('http') ? '_blank' : undefined}
                    rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-4 p-4 bg-white rounded-xl border border-blue-100 hover:shadow-lg transition-all hover:-translate-y-1 group"
                  >
                    <div className="p-3 bg-gradient-to-br from-[#0B3D91] to-[#1E5FB4] rounded-lg text-white group-hover:scale-110 transition-transform">
                      <method.icon size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-[#475569] font-medium">{method.label}</p>
                      <p className="text-[#0B3D91] font-semibold break-all">{method.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="p-6 bg-gradient-to-br from-[#0B3D91] to-[#1E5FB4] rounded-2xl text-white">
              <h4 className="text-xl text-white font-bold mb-4">Availability</h4>
              <p className="leading-relaxed">
                I'm currently open to new opportunities and collaborations. Whether you have a project in mind or just want to connect, feel free to reach out!
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl border border-blue-100">
            <h3 className="text-2xl font-bold text-[#0B3D91] mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-[#475569] mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#475569] mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-[#475569] mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  className="w-full px-4 py-3 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all"
                  placeholder="Project Inquiry"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[#475569] mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#0B3D91] to-[#1E5FB4] text-white rounded-lg font-medium hover:shadow-lg transition-all hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2"
              >
                <Send size={20} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
