import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { LinkedInIcon } from './LinkedInIcon';
import { profile } from '../data/profile';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Process Exposure', href: '#exposure' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#FFFFFF]/95 backdrop-blur-sm border-[#E3E1DA] shadow-[0_1px_3px_rgba(32,42,53,0.05)]'
          : 'bg-[#F5F4F0]/95 border-[#E3E1DA]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-16 sm:h-18">
          <a
            href="#top"
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Suhandhan S V — Home"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded bg-[#253D50] text-white font-heading font-semibold text-sm tracking-wider group-hover:bg-[#1d3040] transition-colors">
              SV
            </span>
            <div className="flex flex-col">
              <span className="font-heading font-semibold text-sm sm:text-base tracking-wide text-[#202A35]">
                {profile.name}
              </span>
              <span className="text-[11px] text-[#68717A] tracking-wide hidden sm:block">
                Senior QA / QC Engineer
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#68717A] hover:text-[#253D50] transition-colors py-1 border-b-2 border-transparent hover:border-[#B47748]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex items-center justify-center w-8 h-8 rounded border border-[#E3E1DA] bg-white text-[#253D50] hover:border-[#253D50] hover:bg-[#253D50] hover:text-white transition-colors"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded border border-[#E3E1DA] bg-white text-[#202A35] hover:border-[#253D50] transition-colors"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <nav
          className="lg:hidden bg-white border-t border-[#E3E1DA] px-5 py-4 space-y-1"
          aria-label="Mobile Navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="block px-3 py-2.5 rounded text-sm font-medium text-[#202A35] hover:bg-[#F5F4F0] hover:text-[#253D50] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 mt-2 border-t border-[#E3E1DA]">
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-[#253D50] hover:text-[#B47748] transition-colors"
            >
              <LinkedInIcon className="w-4 h-4" />
              <span>LinkedIn Profile</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
