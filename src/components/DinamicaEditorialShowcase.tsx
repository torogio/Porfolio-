import type { Project } from '../data/projects';
import type { Language } from '../data/i18n';
import type { ProjectWorldTheme } from '../utils/projectWorlds';
import type { LightboxImageItem } from './LightboxModal';
import { DinamicaObjectsStage } from './DinamicaObjectsStage';
import { DinamicaPlanView } from './DinamicaPlanView';
import { DinamicaBodyGallery } from './DinamicaBodyGallery';
import { DinamicaWalkthrough3D } from './DinamicaWalkthrough3D';

interface DinamicaEditorialShowcaseProps {
  project: Project;
  world: ProjectWorldTheme;
  lang: Language;
  onOpenGallery: (items: LightboxImageItem[], startIndex: number) => void;
}

/**
 * Full 4-stage artistic narrative for Project 00-6 DINÁMICA CONSTRUCTIVA:
 * 1. Open floating singular cutout sculptures + 1 animated video sculpture (interactive 3D rotation)
 * 2. Smooth atmospheric dissolve into overhead Plan View ("objetos en planta")
 * 3. On-body editorial photography gallery ("fotos en el cuerpo")
 * 4. Interactive Three.js 3D walkthrough of the 27-spread standing accordion house-shaped artist book
 */
export function DinamicaEditorialShowcase({
  world,
  lang,
  onOpenGallery,
}: DinamicaEditorialShowcaseProps) {
  return (
    <div data-testid="dinamica-editorial-showcase" className="relative">
      <DinamicaObjectsStage world={world} lang={lang} />
      <DinamicaPlanView
        world={world}
        lang={lang}
        onOpenGallery={onOpenGallery}
      />
      <DinamicaBodyGallery
        world={world}
        lang={lang}
        onOpenGallery={onOpenGallery}
      />
      <DinamicaWalkthrough3D
        world={world}
        lang={lang}
        onOpenGallery={onOpenGallery}
      />
    </div>
  );
}
