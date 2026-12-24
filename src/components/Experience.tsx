import { MapPin, Building2, CheckCircle2 } from 'lucide-react';
import { experienceEntries } from '../data/experience';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function Experience() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="experience"
      className="bg-white border-b border-[#E3E1DA] py-16 sm:py-20"
    >
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-2xl mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <span className="h-[2px] w-5 bg-[#B47748]" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#68717A]">
              Career Timeline
            </span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#202A35] tracking-tight">
            Professional Experience
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#68717A]">
            Progressive industrial experience from automotive component assembly and production
            engineering to senior non-ferrous foundry quality assurance.
          </p>
        </div>

        <div className="relative pl-6 sm:pl-8 border-l border-[#E3E1DA] space-y-8">
          {experienceEntries.map((entry) => (
            <article
              key={entry.id}
              className={`relative rounded-md border p-6 sm:p-8 transition-colors ${
                entry.isCurrent
                  ? 'bg-[#F5F4F0] border-[#253D50]/35 shadow-[0_2px_10px_rgba(37,61,80,0.06)]'
                  : 'bg-white border-[#E3E1DA]'
              }`}
            >
              {/* Timeline Node */}
              <span
                className={`absolute -left-[31px] sm:-left-[39px] top-8 w-3.5 h-3.5 rounded-full border-2 ${
                  entry.isCurrent
                    ? 'bg-[#B47748] border-white ring-2 ring-[#B47748]/30'
                    : 'bg-white border-[#253D50]'
                }`}
                aria-hidden="true"
              />

              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex items-start gap-4">
                  {/* Neutral Company Initials */}
                  <div
                    className={`w-12 h-12 rounded-md flex items-center justify-center font-heading font-semibold text-sm shrink-0 border ${
                      entry.isCurrent
                        ? 'bg-[#253D50] text-white border-[#253D50]'
                        : 'bg-[#F5F4F0] text-[#253D50] border-[#E3E1DA]'
                    }`}
                  >
                    {entry.initials}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-heading text-lg sm:text-xl font-semibold text-[#202A35]">
                        {entry.designation}
                      </h3>
                      {entry.isCurrent && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded text-[11px] font-semibold uppercase tracking-wider bg-[#253D50] text-white">
                          Current Role
                        </span>
                      )}
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#253D50] font-medium">
                      <span className="inline-flex items-center gap-1.5">
                        <Building2 className="w-4 h-4 text-[#B47748]" />
                        {entry.company}
                      </span>
                      {entry.location && (
                        <span className="inline-flex items-center gap-1 text-[#68717A] font-normal">
                          <MapPin className="w-3.5 h-3.5 text-[#B47748]" />
                          {entry.location}
                        </span>
                      )}
                    </div>

                    {(entry.division || entry.department) && (
                      <p className="mt-1 text-xs font-medium text-[#68717A]">
                        {entry.division
                          ? `Division: ${entry.division}`
                          : `Department: ${entry.department}`}
                      </p>
                    )}
                  </div>
                </div>

                <div className="md:text-right shrink-0">
                  <span className="inline-block px-3 py-1 rounded text-xs font-semibold bg-white border border-[#E3E1DA] text-[#202A35]">
                    {entry.period}
                  </span>
                </div>
              </div>

              {entry.description && (
                <p className="mt-4 text-sm sm:text-[15px] text-[#68717A] leading-relaxed">
                  {entry.description}
                </p>
              )}

              {/* Responsibilities */}
              <div className="mt-5 pt-5 border-t border-[#E3E1DA]">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#202A35] mb-3">
                  Key Responsibilities
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2">
                  {entry.responsibilities.map((resp) => (
                    <li
                      key={resp}
                      className="flex items-start gap-2 text-sm text-[#68717A]"
                    >
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#B47748] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {entry.highlight && (
                <div className="mt-5 bg-white border border-[#E3E1DA] border-l-4 border-l-[#B47748] rounded-r-md px-4 py-3 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#B47748] shrink-0 mt-0.5" />
                  <p className="text-sm font-medium text-[#202A35]">
                    {entry.highlight}
                  </p>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
