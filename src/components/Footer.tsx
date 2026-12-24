import { ArrowUp } from 'lucide-react';
import { LinkedInIcon } from './LinkedInIcon';
import { profile } from '../data/profile';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#202A35] text-white py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <p className="font-heading text-lg font-semibold tracking-wide text-white">
              {profile.name}
            </p>
            <p className="mt-1 text-xs sm:text-sm text-white/70">
              Mechanical Engineer | Foundry Quality Assurance | Manufacturing Operations
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex items-center justify-center w-9 h-9 rounded border border-white/15 bg-white/5 text-white hover:bg-[#B47748] hover:border-[#B47748] transition-colors"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-white/15 bg-white/5 text-xs font-medium text-white hover:bg-white/10 transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5 text-[#B47748]" />
              <span>Back to top</span>
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-white/60">
          <p>&copy; 2026 Suhandhan S V. All rights reserved.</p>
          <p>{profile.location}</p>
        </div>
      </div>
    </footer>
  );
}
