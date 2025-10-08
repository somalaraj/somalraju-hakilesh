import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { profileData } from '../data';

export default function Footer() {
  const { personal, footer } = profileData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <footer className="bg-gradient-to-br from-[#0B3D91] via-[#1E5FB4] to-[#0B3D91] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl text-white font-bold mb-4">{personal.name}</h3>
            <p className="text-blue-100 mb-4">
              {personal.role}
            </p>
            <p className="text-blue-200 text-sm">
              Building the future, one line of code at a time.
            </p>
          </div>

          <div>
            <h4 className="text-lg text-white font-bold mb-4">Quick Links</h4>
            <nav className="space-y-2">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(link.href.substring(1))?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="block text-white hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="text-lg text-white font-bold mb-4">Connect With Me</h4>
            <div className="flex gap-4 mb-4">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="GitHub"
              >
                <Github size={24} />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="p-3 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="Email"
              >
                <Mail size={24} />
              </a>
            </div>
            <p className="text-blue-100 text-sm">{personal.email}</p>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 flex items-center justify-between flex-wrap gap-4">
          <p className="text-blue-100 text-sm">{footer.copyright}</p>

          <button
            onClick={scrollToTop}
            className="p-2 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-all hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
}
