export type AboutSectionId = 'experience' | 'education' | 'skills' | 'languages';

export const ABOUT_SECTION_IDS: readonly AboutSectionId[] = [
  'experience',
  'education',
  'skills',
  'languages',
] as const;

export type AboutAccordionState = Record<AboutSectionId, boolean>;

export function createInitialAboutSections(): AboutAccordionState {
  return {
    experience: false,
    education: false,
    skills: false,
    languages: false,
  };
}

export function toggleAboutSection(
  state: AboutAccordionState,
  sectionId: AboutSectionId
): AboutAccordionState {
  return {
    ...state,
    [sectionId]: !state[sectionId],
  };
}

export function countOpenAboutSections(state: AboutAccordionState): number {
  return ABOUT_SECTION_IDS.reduce(
    (count, id) => count + (state[id] ? 1 : 0),
    0
  );
}
