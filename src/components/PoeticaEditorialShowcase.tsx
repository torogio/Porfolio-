import type { Project } from '../data/projects';
import type { Language } from '../data/i18n';
import type { ProjectWorldTheme } from '../utils/projectWorlds';
import type { LightboxImageItem } from './LightboxModal';
import { PoeticaScientificStudy } from './PoeticaScientificStudy';
import { PoeticaForestGallery } from './PoeticaForestGallery';
import { PoeticaDiscoReferenceBar } from './PoeticaDiscoReferenceBar';

interface PoeticaEditorialShowcaseProps {
  project: Project;
  world: ProjectWorldTheme;
  lang: Language;
  onSelectPhoto: (index: number) => void;
  onOpenGallery: (items: LightboxImageItem[], startIndex: number) => void;
}

/**
 * Orchestrates Project 4 (Poética Constructiva):
 * 02 · Interactive draggable scientific dissection (Insect <-> Motorcycle Suit)
 * 03 · Interactive woodland production photography (7 forest frames)
 * 04 · Horizontal Disco Elysium formal reference bar directly before the Collection
 */
export function PoeticaEditorialShowcase({
  project,
  world,
  lang,
  onSelectPhoto,
  onOpenGallery,
}: PoeticaEditorialShowcaseProps) {
  return (
    <div className="space-y-16 sm:space-y-24">
      <PoeticaScientificStudy
        world={world}
        lang={lang}
        onOpenGallery={onOpenGallery}
      />

      <PoeticaForestGallery
        project={project}
        world={world}
        lang={lang}
        onSelectPhoto={onSelectPhoto}
      />

      <PoeticaDiscoReferenceBar
        world={world}
        lang={lang}
        onOpenGallery={onOpenGallery}
      />
    </div>
  );
}
