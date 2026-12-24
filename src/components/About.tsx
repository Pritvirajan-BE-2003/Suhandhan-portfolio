import { summaryContent } from '../data/profile';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function About() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="about"
      className="bg-white border-b border-[#E3E1DA] py-16 sm:py-20"
    >
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <span className="h-[2px] w-5 bg-[#B47748]" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#68717A]">
              Professional Summary
            </span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#202A35] tracking-tight mb-6">
            {summaryContent.heading}
          </h2>
          <div className="space-y-4 text-[15px] sm:text-base text-[#68717A] leading-relaxed">
            {summaryContent.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Four Professional Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-10 pt-10 border-t border-[#E3E1DA]">
          {summaryContent.metrics.map((metric) => (
            <div
              key={metric.label}
              className="bg-[#F5F4F0] border border-[#E3E1DA] rounded-md p-5 sm:p-6"
            >
              <div className="font-heading text-2xl sm:text-3xl font-semibold text-[#253D50]">
                {metric.value}
              </div>
              <div className="mt-1.5 text-xs sm:text-sm font-medium text-[#68717A]">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
