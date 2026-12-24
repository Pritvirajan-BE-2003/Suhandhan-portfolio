import { industrialExposureItems } from '../data/expertise';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function IndustrialExposure() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="exposure"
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
              Work Areas
            </span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#202A35] tracking-tight">
            Industrial Experience &amp; Process Exposure
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#68717A]">
            Key manufacturing and quality environments across non-ferrous foundries, metallurgical
            laboratories, and automotive production floors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industrialExposureItems.map((item) => (
            <article
              key={item.id}
              className="bg-[#F5F4F0] border border-[#E3E1DA] rounded-md overflow-hidden flex flex-col hover:border-[#253D50]/40 transition-colors"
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
                <p className="mt-2 text-sm text-[#68717A] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-xs text-[#68717A]">
          Note: Industrial photographs shown above illustrate general manufacturing, foundry, and
          testing processes and are not photographs of specific employer facilities.
        </p>
      </div>
    </section>
  );
}
