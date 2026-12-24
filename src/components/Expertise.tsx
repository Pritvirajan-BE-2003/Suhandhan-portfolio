import { expertiseItems } from '../data/expertise';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function Expertise() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="expertise"
      className="bg-[#F5F4F0] border-b border-[#E3E1DA] py-16 sm:py-20"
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
              Core Expertise
            </span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#202A35] tracking-tight">
            Core Engineering &amp; Quality Capabilities
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#68717A]">
            Practical technical capabilities across non-ferrous foundry operations, metallurgical
            testing laboratories, and manufacturing quality control.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertiseItems.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-[#E3E1DA] rounded-md overflow-hidden flex flex-col hover:border-[#253D50]/40 transition-colors"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#E3E1DA]">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-heading text-lg font-semibold text-[#202A35]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#68717A] leading-relaxed flex-1">
                  {item.description}
                </p>
                <div className="mt-5 pt-4 border-t border-[#E3E1DA] flex flex-wrap items-start content-start gap-1.5 md:min-h-[88px]">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-block px-2.5 py-1 rounded text-xs font-medium bg-[#F5F4F0] text-[#202A35] border border-[#E3E1DA]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
