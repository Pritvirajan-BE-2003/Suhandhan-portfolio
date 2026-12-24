import { GraduationCap } from 'lucide-react';
import { educationQualifications } from '../data/profile';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function Education() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="education"
      className="bg-[#F5F4F0] border-b border-[#E3E1DA] py-16 sm:py-20"
    >
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-2xl mb-10">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <span className="h-[2px] w-5 bg-[#B47748]" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#68717A]">
              Academic Qualifications
            </span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#202A35] tracking-tight">
            Education
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {educationQualifications.map((edu, index) => (
            <article
              key={edu.id}
              className={`bg-white border rounded-md p-6 sm:p-7 flex flex-col justify-between ${
                index === 0
                  ? 'border-[#253D50]/35 shadow-[0_2px_10px_rgba(37,61,80,0.05)]'
                  : 'border-[#E3E1DA]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-10 h-10 rounded-md bg-[#F5F4F0] border border-[#E3E1DA] flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5 text-[#B47748]" />
                  </div>
                  <span className="inline-block px-3 py-1 rounded text-xs font-semibold bg-[#F5F4F0] border border-[#E3E1DA] text-[#202A35]">
                    {edu.duration}
                  </span>
                </div>

                <h3 className="font-heading text-lg font-semibold text-[#202A35] leading-snug">
                  {edu.qualification}
                </h3>

                {edu.institution && (
                  <p className="mt-2 text-sm text-[#253D50] font-medium">
                    {edu.institution}
                  </p>
                )}
              </div>

              <div className="mt-5 pt-4 border-t border-[#E3E1DA] flex flex-wrap gap-2">
                {edu.metrics.map((metric) => (
                  <span
                    key={metric}
                    className="inline-flex items-center px-2.5 py-1 rounded text-xs font-semibold bg-[#F5F4F0] text-[#202A35] border border-[#E3E1DA]"
                  >
                    {metric}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
