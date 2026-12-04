import {ArrowUpRight, Layers, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {
  PORTFOLIO_PROJECTS,
  PROJECT_CATEGORIES,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/portfolioData';

interface PortfolioSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function PortfolioSection({onSelectService}: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({...prev, [id]: true}));
  };

  return (
    <section
      id="portfolio"
      className="bg-[#F7F2E8] text-[#292D29] py-20 sm:py-28 border-b border-[#173D32]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#245747]">
              04 · Selected Work
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-[#173D32] text-balance">
              Curated Websites, Shopify Storefronts &amp; Brand Concepts
            </h2>
          </div>
          <p className="text-sm text-[#292D29]/75 max-w-md leading-relaxed">
            A showcase of concept builds and brand identity explorations illustrating design
            direction, storefront usability, and marketing structure.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-[#173D32]/15 pb-5"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs sm:text-[13px] font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#173D32] text-[#F2EBDD]'
                    : 'bg-[#F2EBDD] text-[#292D29]/80 border border-[#173D32]/15 hover:border-[#173D32]/40 hover:text-[#173D32]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group bg-[#F2EBDD] border border-[#173D32]/12 rounded-sm overflow-hidden flex flex-col justify-between transition-shadow duration-200 hover:shadow-md"
            >
              <div>
                <div className="aspect-[4/3] w-full bg-[#173D32]/10 overflow-hidden relative border-b border-[#173D32]/10">
                  {failedImages[project.id] ? (
                    <div className="w-full h-full bg-gradient-to-br from-[#173D32] to-[#245747] text-[#F2EBDD] p-6 flex flex-col items-center justify-center text-center">
                      <Layers className="w-8 h-8 text-[#D6C8A9] mb-3" />
                      <p className="font-serif text-lg">{project.title}</p>
                      <p className="mt-1 text-xs text-[#D6C8A9]">{project.category}</p>
                    </div>
                  ) : (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() => handleImageError(project.id)}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  )}
                </div>

                <div className="p-6 sm:p-7">
                  <div className="flex items-center gap-2 text-xs text-[#245747] font-medium">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#292D29]/65">{project.projectType}</span>
                  </div>

                  <h3 className="mt-2.5 font-serif text-xl text-[#173D32] leading-snug">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#292D29]/80">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-4 border-t border-[#173D32]/10 flex flex-col gap-4">
                <p className="text-xs text-[#292D29]/65 leading-relaxed">
                  {project.tools.join(' · ')}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center justify-between w-full px-4 py-2.5 text-xs font-medium tracking-wide text-[#173D32] border border-[#173D32]/25 rounded-sm hover:bg-[#173D32] hover:text-[#F2EBDD] transition-colors duration-150 cursor-pointer"
                >
                  <span>View Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 bg-[#173D32]/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-[#F2EBDD] text-[#292D29] w-full max-w-3xl rounded-sm border border-[#D6C8A9]/40 shadow-2xl overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#173D32]/15 bg-[#F7F2E8]">
              <div className="flex items-center gap-2 text-xs font-medium text-[#245747]">
                <span>{selectedProject.category}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#292D29]/70">{selectedProject.projectType}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="w-9 h-9 inline-flex items-center justify-center rounded-sm text-[#173D32] hover:bg-[#173D32]/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-[16/10] w-full bg-[#173D32]/10 overflow-hidden border-b border-[#173D32]/10">
              {failedImages[selectedProject.id] ? (
                <div className="w-full h-full bg-gradient-to-br from-[#173D32] to-[#245747] text-[#F2EBDD] p-8 flex flex-col items-center justify-center text-center">
                  <Layers className="w-10 h-10 text-[#D6C8A9] mb-3" />
                  <p className="font-serif text-2xl">{selectedProject.title}</p>
                </div>
              ) : (
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h3 id="project-modal-title" className="font-serif text-2xl sm:text-3xl text-[#173D32]">
                  {selectedProject.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#292D29]/85">
                  {selectedProject.detailedBrief}
                </p>
              </div>

              <div className="pt-5 border-t border-[#173D32]/12">
                <p className="text-xs tracking-[0.14em] uppercase text-[#245747] font-medium">
                  Strategic &amp; Design Direction
                </p>
                <ul className="mt-3 space-y-2">
                  {selectedProject.approach.map((point) => (
                    <li key={point} className="text-sm text-[#292D29]/85 flex items-start gap-2.5">
                      <span className="text-[#173D32] font-semibold mt-0.5" aria-hidden="true">
                        —
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-[#173D32]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs tracking-[0.12em] uppercase text-[#245747]">Tools &amp; Focus</p>
                  <p className="mt-1 text-xs sm:text-sm text-[#292D29]/80">
                    {selectedProject.tools.join(' · ')}
                  </p>
                </div>
                <a
                  href="#contact"
                  onClick={() => {
                    onSelectService(selectedProject.relatedService);
                    setSelectedProject(null);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-medium bg-[#173D32] text-[#F2EBDD] rounded-sm hover:bg-[#245747] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Build a Similar Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
