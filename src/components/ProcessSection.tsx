import {PROCESS_STEPS} from '../data/portfolioData';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="bg-[#173D32] text-[#F2EBDD] py-20 sm:py-28 border-b border-[#D6C8A9]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D6C8A9]">
            05 · My Work Process
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-[#F2EBDD] text-balance">
            Turning Vision Into Digital Results.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#F2EBDD]/80 leading-relaxed">
            A clear, structured workflow that moves from brand clarity to execution and ongoing
            growth.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-10 border-t border-[#D6C8A9]/20">
          {PROCESS_STEPS.map((step) => (
            <div key={step.number} className="flex flex-col">
              <span className="font-serif text-3xl sm:text-4xl text-[#D6C8A9] tabular-nums">
                {step.number}
              </span>
              <h3 className="mt-4 font-serif text-2xl text-[#F2EBDD]">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F2EBDD]/80">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
