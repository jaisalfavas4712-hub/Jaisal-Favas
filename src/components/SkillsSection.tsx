import {SKILL_CATEGORIES} from '../data/portfolioData';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="bg-[#F2EBDD] text-[#292D29] py-20 sm:py-28 border-b border-[#173D32]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#245747]">
            03 · Skills &amp; Expertise
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-[#173D32] text-balance">
            Core Disciplines Across Design, Code &amp; Growth
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#292D29]/80 leading-relaxed">
            A practical skill set bridging visual communication, technical storefront setup, and
            performance-oriented marketing channels.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 pt-10 border-t border-[#173D32]/15">
          {SKILL_CATEGORIES.map((category, idx) => (
            <div key={category.title} className="flex flex-col">
              <div className="pb-5 border-b border-[#173D32]/15">
                <span className="text-xs tracking-[0.14em] uppercase text-[#245747]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-serif text-2xl text-[#173D32]">{category.title}</h3>
                <p className="mt-1 text-xs text-[#292D29]/70">{category.subtitle}</p>
              </div>

              <ul className="mt-6 divide-y divide-[#173D32]/10">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="py-3.5 flex items-center justify-between text-sm sm:text-[15px] font-medium text-[#292D29]"
                  >
                    <span>{skill}</span>
                    <span className="text-xs text-[#245747]" aria-hidden="true">
                      —
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
