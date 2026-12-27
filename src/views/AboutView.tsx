import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { DESIGNER_PROFILE } from '../data/projects';
import { UI_COPY, type Language } from '../data/i18n';
import { EditorialImage } from '../components/EditorialImage';
import { routeToPath, type PortfolioRoute } from '../utils/portfolio';
import {
  createInitialAboutSections,
  toggleAboutSection,
  type AboutAccordionState,
  type AboutSectionId,
} from '../utils/aboutAccordion';

interface AboutViewProps {
  lang: Language;
  onNavigate: (route: PortfolioRoute) => void;
}

interface CollapsibleSectionProps {
  id: AboutSectionId;
  heading: string;
  accentColor: string;
  isOpen: boolean;
  onToggle: (id: AboutSectionId) => void;
  children: ReactNode;
}

const SKILL_ACCENTS = ['#E6392E', '#244CE6', '#139A63', '#D92B8A'] as const;

function CollapsibleAboutSection({
  id,
  heading,
  accentColor,
  isOpen,
  onToggle,
  children,
}: CollapsibleSectionProps) {
  const headingId = `about-section-heading-${id}`;
  const panelId = `about-section-panel-${id}`;

  return (
    <section aria-labelledby={headingId} className="border-b border-[#E0D9CC]">
      <h2 id={headingId}>
        <button
          type="button"
          onClick={() => onToggle(id)}
          aria-expanded={isOpen}
          aria-controls={panelId}
          data-cursor-color={accentColor}
          className="group flex min-h-[64px] w-full items-center justify-between gap-4 py-4 text-left transition-colors duration-150 hover:bg-[#F2EDE2]/65"
        >
          <span
            style={{ backgroundColor: accentColor }}
            className="inline-block px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#FFFFFF] transition-transform duration-150 group-hover:translate-x-0.5"
          >
            {heading}
          </span>

          <span
            aria-hidden="true"
            className="relative flex h-8 w-8 shrink-0 items-center justify-center border border-[#E0D9CC] bg-[#FAF7F0] transition-colors duration-150 group-hover:border-[#141413]"
          >
            <span
              style={{ backgroundColor: isOpen ? accentColor : '#141413' }}
              className="block h-[1.5px] w-3 transition-colors duration-150"
            />
            <span
              style={{ backgroundColor: isOpen ? accentColor : '#141413' }}
              className={`absolute block h-3 w-[1.5px] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isOpen ? 'scale-y-0 opacity-0' : 'scale-y-100 opacity-100'
              }`}
            />
          </span>
        </button>
      </h2>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={headingId}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="pb-7 pt-1"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function AboutView({ lang, onNavigate }: AboutViewProps) {
  const copy = UI_COPY[lang].about;
  const [openSections, setOpenSections] = useState<AboutAccordionState>(() =>
    createInitialAboutSections()
  );

  const handleToggleSection = (sectionId: AboutSectionId) => {
    setOpenSections((prev) => toggleAboutSection(prev, sectionId));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10"
    >
      {/* Asymmetric 2-Column Split Separated by Hairline Border */}
      <div className="grid grid-cols-1 border-b border-[#E0D9CC] lg:grid-cols-12 lg:items-stretch">
        {/* Left Column: Editorial Portrait with Playful Offset Color Frame */}
        <aside className="border-b border-[#E0D9CC] py-10 lg:col-span-5 lg:border-b-0 lg:border-r lg:py-14 lg:pr-10">
          <div className="lg:sticky lg:top-24">
            <div className="relative pr-3 pb-3">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 bg-[#F4B41A]"
              />
              <div
                data-cursor-color="#139A63"
                className="relative border-2 border-[#141413] bg-[#F2EDE2]"
              >
                <EditorialImage
                  src={DESIGNER_PROFILE.portraitImage}
                  alt={DESIGNER_PROFILE.portraitAlt}
                  fallbackTitle={DESIGNER_PROFILE.name}
                  fallbackIndex="PORTRAIT"
                  className="aspect-[3/4] w-full"
                  imgClassName="object-cover object-[50%_20%]"
                />
              </div>
            </div>

            {/* Clean Unboxed Identity & CV Facts Ledger */}
            <div className="mt-5 flex items-baseline justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.06em] text-[#57534C]">
              <span className="font-semibold text-[#141413]">
                {DESIGNER_PROFILE.name}
              </span>
              <span className="text-[#139A63]">{copy.sidebarMeta.locationValue}</span>
            </div>

            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 border-t border-[#E0D9CC] pt-4 font-mono text-[11px] uppercase tracking-[0.05em]">
              <div>
                <dt className="text-[#57534C]">{copy.sidebarMeta.ageLabel}</dt>
                <dd className="mt-0.5 font-semibold text-[#141413] tabular-nums whitespace-nowrap">
                  {copy.sidebarMeta.ageValue}
                </dd>
              </div>
              <div>
                <dt className="text-[#57534C]">{copy.sidebarMeta.statusLabel}</dt>
                <dd className="mt-0.5 font-semibold leading-snug text-[#244CE6]">
                  {copy.sidebarMeta.statusValue}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[#E0D9CC] pt-5 font-mono text-xs uppercase tracking-[0.06em]">
              <a
                href={routeToPath({ page: 'proyectos' })}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: 'proyectos' });
                }}
                data-cursor-color="#244CE6"
                className="inline-flex min-h-[38px] items-center bg-[#244CE6] px-4 font-semibold text-[#FFFFFF] whitespace-nowrap transition-transform hover:-translate-y-0.5"
              >
                {copy.viewArchive}
              </a>
              <a
                href={routeToPath({ page: 'contacto' })}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: 'contacto' });
                }}
                data-cursor-color="#D92B8A"
                className="inline-flex min-h-[38px] items-center border border-[#D92B8A] px-4 font-semibold text-[#D92B8A] whitespace-nowrap transition-colors hover:bg-[#D92B8A] hover:text-[#FFFFFF]"
              >
                {copy.contactLink}
              </a>
              <a
                href={DESIGNER_PROFILE.cvPath}
                download={DESIGNER_PROFILE.cvFileName}
                data-cursor-color="#F4B41A"
                className="inline-flex min-h-[38px] items-center border border-[#141413] bg-[#FAF7F0] px-4 font-semibold text-[#141413] whitespace-nowrap transition-colors hover:bg-[#141413] hover:text-[#FAF7F0]"
              >
                {copy.downloadCv}
              </a>
            </div>
          </div>
        </aside>

        {/* Right Column: Structured Bio + Collapsible Experience, Education, Skills & Languages */}
        <div className="py-10 lg:col-span-7 lg:py-14 lg:pl-12">
          {/* Bio Section */}
          <section aria-labelledby="about-heading">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#139A63]">
              {copy.kicker}
            </p>
            <h1
              id="about-heading"
              className="mt-3 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-bold uppercase leading-[0.94] tracking-[-0.02em] text-[#141413]"
            >
              {copy.heading}
              <span aria-hidden="true" className="text-[#E6392E]">
                .
              </span>
            </h1>

            {/* Multidisciplinary Practice Strip (Unboxed Editorial Typography) */}
            <p
              aria-label={copy.disciplinesLabel}
              className="mt-5 border-y border-[#E0D9CC] py-3 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#141413]"
            >
              {copy.disciplines.map((discipline, idx) => (
                <span key={discipline}>
                  {discipline}
                  {idx < copy.disciplines.length - 1 && (
                    <span
                      aria-hidden="true"
                      style={{ color: SKILL_ACCENTS[idx % SKILL_ACCENTS.length] }}
                      className="mx-2.5 font-bold"
                    >
                      /
                    </span>
                  )}
                </span>
              ))}
            </p>

            <div className="mt-7 max-w-2xl space-y-5 text-[16px] leading-[1.7] text-[#141413]">
              {copy.bioParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* Collapsible Editorial Dossier: 01–04 */}
          <div className="mt-12 border-t border-[#E0D9CC]">
            {/* 01. Academic Experience & Projects */}
            <CollapsibleAboutSection
              id="experience"
              heading={copy.experienceHeading}
              accentColor="#E6392E"
              isOpen={openSections.experience}
              onToggle={handleToggleSection}
            >
              <ol className="divide-y divide-[#E0D9CC] border-t border-[#E0D9CC]">
                {copy.experience.map((entry) => (
                  <li
                    key={`${entry.period}-${entry.title}`}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                  >
                    <div className="font-mono text-xs font-semibold text-[#E6392E] tabular-nums sm:col-span-3">
                      {entry.period}
                    </div>
                    <div className="sm:col-span-9">
                      <h3 className="text-[15px] font-semibold text-[#141413]">
                        {entry.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-[#57534C]">
                        {entry.studio}
                      </p>
                      <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-[#57534C]">
                        {entry.highlights.map((item) => (
                          <li key={item} className="flex gap-2">
                            <span aria-hidden="true" className="text-[#E6392E] select-none">
                              —
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ol>
            </CollapsibleAboutSection>

            {/* 02. Education */}
            <CollapsibleAboutSection
              id="education"
              heading={copy.educationHeading}
              accentColor="#244CE6"
              isOpen={openSections.education}
              onToggle={handleToggleSection}
            >
              <ol className="divide-y divide-[#E0D9CC] border-t border-[#E0D9CC]">
                {copy.education.map((entry) => (
                  <li
                    key={entry.title}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                  >
                    <div className="font-mono text-xs font-semibold text-[#244CE6] tabular-nums sm:col-span-3">
                      {entry.period}
                    </div>
                    <div className="sm:col-span-9">
                      <h3 className="text-[15px] font-semibold text-[#141413]">
                        {entry.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-[#57534C]">
                        {entry.institution}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#57534C]">
                        {entry.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </CollapsibleAboutSection>

            {/* 03. Skills */}
            <CollapsibleAboutSection
              id="skills"
              heading={copy.skillsHeading}
              accentColor="#139A63"
              isOpen={openSections.skills}
              onToggle={handleToggleSection}
            >
              <div className="divide-y divide-[#E0D9CC] border-t border-[#E0D9CC]">
                {copy.skills.map((group, groupIdx) => {
                  const groupColor = SKILL_ACCENTS[groupIdx % SKILL_ACCENTS.length];
                  return (
                    <div
                      key={group.category}
                      className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                    >
                      <h3
                        style={{ color: groupColor }}
                        className="font-mono text-xs font-semibold uppercase tracking-[0.05em] sm:col-span-4"
                      >
                        {group.category}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-[#141413] sm:col-span-8">
                        {group.items.map((skill, idx) => (
                          <span key={skill}>
                            {skill}
                            {idx < group.items.length - 1 && (
                              <span
                                style={{ color: groupColor }}
                                className="mx-2 font-semibold"
                                aria-hidden="true"
                              >
                                /
                              </span>
                            )}
                          </span>
                        ))}
                      </p>
                    </div>
                  );
                })}
              </div>
            </CollapsibleAboutSection>

            {/* 04. Languages */}
            <CollapsibleAboutSection
              id="languages"
              heading={copy.languagesHeading}
              accentColor="#D92B8A"
              isOpen={openSections.languages}
              onToggle={handleToggleSection}
            >
              <dl className="grid grid-cols-1 divide-y divide-[#E0D9CC] border-t border-[#E0D9CC] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {copy.languages.map((language) => (
                  <div
                    key={language.name}
                    className="py-5 sm:px-5 sm:first:pl-0 sm:last:pr-0"
                  >
                    <dt className="text-[15px] font-semibold text-[#141413]">
                      {language.name}
                    </dt>
                    <dd className="mt-1 font-mono text-xs uppercase tracking-[0.06em] text-[#57534C]">
                      {language.level}
                    </dd>
                  </div>
                ))}
              </dl>
            </CollapsibleAboutSection>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
