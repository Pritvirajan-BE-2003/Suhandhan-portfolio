import { ArrowRight, MapPin } from 'lucide-react';
import { LinkedInIcon } from './LinkedInIcon';
import { heroContent, profile } from '../data/profile';
import suhandhanPortraitImg from '../assets/images/suhandhan-portrait.jpg';

export function Hero() {
  return (
    <section
      id="top"
      className="bg-[#F5F4F0] border-b border-[#E3E1DA] py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Introduction */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-6 bg-[#B47748]" aria-hidden="true" />
              <p className="text-xs sm:text-[13px] font-semibold tracking-[0.14em] uppercase text-[#253D50]">
                {heroContent.eyebrow}
              </p>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-semibold text-[#202A35] leading-[1.15] tracking-tight">
              {heroContent.headingLine1}
              <br />
              <span className="text-[#253D50]">{heroContent.headingLine2}</span>
            </h1>

            <p className="text-base sm:text-[17px] text-[#68717A] leading-relaxed max-w-2xl">
              {heroContent.supportingText}
            </p>

            {/* Three Key Capabilities */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-2">
              {heroContent.capabilities.map((cap) => (
                <div
                  key={cap.index}
                  className="bg-white border border-[#E3E1DA] rounded-md px-4 py-3 flex items-center gap-3"
                >
                  <span className="text-xs font-semibold tracking-wider text-[#B47748] font-mono">
                    {cap.index}
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-[#202A35]">
                    {cap.label}
                  </span>
                </div>
              ))}
            </div>

            {/* CTAs & LinkedIn */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#experience"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#253D50] text-white text-sm font-medium hover:bg-[#1b2e3d] transition-colors shadow-sm"
              >
                <span>Explore My Experience</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-white border border-[#E3E1DA] text-[#202A35] text-sm font-medium hover:border-[#253D50] hover:text-[#253D50] transition-colors"
              >
                <span>Contact Me</span>
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect with Suhandhan S V on LinkedIn"
                title="LinkedIn Profile"
                className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-white border border-[#E3E1DA] text-[#253D50] hover:border-[#253D50] hover:bg-[#253D50] hover:text-white transition-colors"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
            </div>

            {/* Current Role & Location Strip */}
            <div className="pt-3 border-t border-[#E3E1DA] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#68717A]">
              <div>
                <span className="font-semibold text-[#202A35]">{profile.name}</span>
                <span className="mx-2 text-[#B47748]">•</span>
                <span>{profile.currentOrganisation}</span>
              </div>
              <div className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#B47748]" />
                <span>{profile.location}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Portrait Photograph */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[360px] sm:max-w-[400px] lg:max-w-[440px] aspect-[3/4] rounded-lg overflow-hidden border border-[#E3E1DA] bg-[#F5F4F0] shadow-sm">
              <img
                src={suhandhanPortraitImg}
                alt="Portrait of Suhandhan S V, Senior Quality Assurance and Quality Control Engineer"
                className="w-full h-full object-cover object-[50%_35%]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
