import { Mail, Phone, MapPin } from 'lucide-react';
import { LinkedInIcon } from './LinkedInIcon';
import { profile } from '../data/profile';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function Contact() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="contact"
      className="bg-white border-b border-[#E3E1DA] py-16 sm:py-20"
    >
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-5 bg-[#B47748]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#68717A]">
                Professional Inquiries
              </span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#202A35] tracking-tight">
              Let&apos;s Connect Professionally
            </h2>
            <p className="text-sm sm:text-base text-[#68717A] leading-relaxed max-w-xl">
              Open to connecting with professionals and organisations in manufacturing, foundry
              operations, metallurgical quality, production engineering and industrial quality
              assurance.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#253D50] text-white text-sm font-medium hover:bg-[#1b2e3d] transition-colors shadow-sm"
              >
                <LinkedInIcon className="w-4 h-4" />
                <span>Connect on LinkedIn</span>
              </a>
              <a
                href={profile.contact.emailHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#F5F4F0] border border-[#E3E1DA] text-[#202A35] text-sm font-medium hover:border-[#253D50] hover:text-[#253D50] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#B47748]" />
                <span>Send an Email</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#F5F4F0] border border-[#E3E1DA] rounded-md p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded bg-white border border-[#E3E1DA] flex items-center justify-center text-[#B47748] shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#68717A]">
                    Email
                  </p>
                  <a
                    href={profile.contact.emailHref}
                    className="mt-1 block text-sm font-medium text-[#202A35] hover:text-[#253D50] hover:underline"
                  >
                    {profile.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded bg-white border border-[#E3E1DA] flex items-center justify-center text-[#B47748] shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#68717A]">
                    Phone
                  </p>
                  <a
                    href={profile.contact.phoneHref}
                    className="mt-1 block text-sm font-medium text-[#202A35] hover:text-[#253D50] hover:underline"
                  >
                    {profile.contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded bg-white border border-[#E3E1DA] flex items-center justify-center text-[#B47748] shrink-0">
                  <LinkedInIcon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#68717A]">
                    LinkedIn Profile
                  </p>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm font-medium text-[#253D50] hover:underline"
                  >
                    suhandhan-s-v-7b32562a3
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded bg-white border border-[#E3E1DA] flex items-center justify-center text-[#B47748] shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#68717A]">
                    Location
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#202A35]">
                    {profile.location}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
