import { DESIGNER_PROFILE } from '../data/projects';
import { UI_COPY, type Language } from '../data/i18n';
import { useBuenosAiresClock } from '../hooks/useBuenosAiresClock';
import { routeToPath, type PortfolioRoute } from '../utils/portfolio';
import type { ProjectWorldTheme } from '../utils/projectWorlds';

interface FooterProps {
  lang: Language;
  worldTheme?: ProjectWorldTheme | null;
  onNavigate: (route: PortfolioRoute) => void;
}

export function Footer({ lang, worldTheme, onNavigate }: FooterProps) {
  const baTime = useBuenosAiresClock();
  const copy = UI_COPY[lang].contact;

  return (
    <footer
      style={
        worldTheme
          ? {
              backgroundColor: worldTheme.bg,
              borderTopColor: worldTheme.hairline,
            }
          : undefined
      }
      className={`${worldTheme ? 'mt-0' : 'mt-8'} border-t border-[#E0D9CC] bg-[#FAF7F0] transition-colors duration-500`}
    >
      <div
        style={worldTheme ? { color: worldTheme.muted } : undefined}
        className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 px-5 py-7 font-mono text-[11px] uppercase tracking-[0.06em] text-[#57534C] sm:flex-row sm:items-center sm:px-8 lg:px-10"
      >
        <p className="flex items-center gap-2.5">
          {worldTheme ? (
            <span
              aria-hidden="true"
              style={{ backgroundColor: worldTheme.accent }}
              className="h-2 w-2 rounded-full"
            />
          ) : (
            <span aria-hidden="true" className="inline-flex gap-1">
              <span className="h-2 w-2 rounded-full bg-[#E6392E]" />
              <span className="h-2 w-2 rounded-full bg-[#F4B41A]" />
              <span className="h-2 w-2 rounded-full bg-[#244CE6]" />
            </span>
          )}
          <span>{copy.copyright}</span>
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={routeToPath({ page: 'contacto' })}
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'contacto' });
            }}
            data-cursor-color={worldTheme ? worldTheme.accent : '#244CE6'}
            style={worldTheme ? { color: worldTheme.ink } : undefined}
            className="font-medium text-[#141413] transition-colors hover:opacity-75"
          >
            {DESIGNER_PROFILE.email}
          </a>
          <span
            style={worldTheme ? { color: worldTheme.accentText } : undefined}
            className="tabular-nums text-[#244CE6]"
          >
            {baTime} (GMT-3)
          </span>
        </div>
      </div>
    </footer>
  );
}
