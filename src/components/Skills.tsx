import { Flame, ShieldCheck, FlaskConical, Factory } from 'lucide-react';
import { skillCategories, type SkillCategory } from '../data/skills';
import { useScrollReveal } from '../hooks/useScrollReveal';

const iconMap: Record<SkillCategory['iconName'], typeof Flame> = {
  Flame,
  ShieldCheck,
  FlaskConical,
  Factory,
};

export function Skills() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="skills"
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
              Technical Competencies
            </span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#202A35] tracking-tight">
            Technical Skills
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#68717A]">
            Domain-specific skills spanning non-ferrous metallurgy, inspection standards, laboratory
            testing, and shop-floor manufacturing operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category) => {
            const Icon = iconMap[category.iconName];
            return (
              <div
                key={category.id}
                className="bg-white border border-[#E3E1DA] rounded-md p-6 sm:p-7"
              >
                <div className="flex items-center gap-3 pb-4 border-b border-[#E3E1DA]">
                  <div className="w-9 h-9 rounded bg-[#F5F4F0] border border-[#E3E1DA] flex items-center justify-center text-[#B47748]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-xs sm:text-sm font-semibold tracking-[0.1em] text-[#253D50]">
                    {category.title}
                  </h3>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center px-3 py-1.5 rounded text-xs sm:text-sm font-medium bg-[#F5F4F0] text-[#202A35] border border-[#E3E1DA] hover:border-[#253D50]/50 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
