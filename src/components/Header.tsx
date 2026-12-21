import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { DESIGNER_PROFILE } from '../data/projects';
import { UI_COPY, type Language } from '../data/i18n';
import { useBuenosAiresClock } from '../hooks/useBuenosAiresClock';
import {
  getActiveNavSection,
  routeToPath,
  type PortfolioRoute,
} from '../utils/portfolio';
import type { ProjectWorldTheme } from '../utils/projectWorlds';

interface HeaderProps {
  route: PortfolioRoute;
  lang: Language;
  worldTheme?: ProjectWorldTheme | null;
  onChangeLang: (lang: Language) => void;
  onNavigate: (route: PortfolioRoute) => void;
}

const NAV_ROUTES: Array<{
  id: 'inicio' | 'proyectos' | 'sobre-mi' | 'contacto';
  route: PortfolioRoute;
  accent: string;
}> = [
  { id: 'inicio', route: { page: 'inicio' }, accent: '#E6392E' },
  { id: 'proyectos', route: { page: 'proyectos' }, accent: '#244CE6' },
  { id: 'sobre-mi', route: { page: 'sobre-mi' }, accent: '#139A63' },
  { id: 'contacto', route: { page: 'contacto' }, accent: '#D92B8A' },
];

export function Header({
  route,
  lang,
  worldTheme,
  onChangeLang,
  onNavigate,
}: HeaderProps) {
  const baTime = useBuenosAiresClock();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeSection = getActiveNavSection(route);
  const copy = UI_COPY[lang].nav;

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    targetRoute: PortfolioRoute
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(targetRoute);
  };

  return (
    <>
      <header
        style={
          worldTheme
            ? {
                backgroundColor: worldTheme.headerBg,
                borderBottomColor: worldTheme.hairline,
                color: worldTheme.ink,
              }
            : undefined
        }
        className="sticky top-0 z-40 border-b border-[#E0D9CC] bg-[#FAF7F0]/92 backdrop-blur-md transition-colors duration-500"
      >
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          {/* Zone 1: Brand Wordmark */}
          <a
            href={routeToPath({ page: 'inicio' })}
            onClick={(e) => handleLinkClick(e, { page: 'inicio' })}
            data-cursor-color={worldTheme ? worldTheme.accent : '#E6392E'}
            style={worldTheme ? { color: worldTheme.ink } : undefined}
            className="group inline-flex items-center gap-2.5 font-display text-lg font-bold uppercase tracking-[0.04em] text-[#141413] whitespace-nowrap shrink-0 transition-colors duration-150 hover:opacity-80"
          >
            <span
              aria-hidden="true"
              style={
                worldTheme
                  ? { backgroundColor: worldTheme.accent }
                  : undefined
              }
              className="h-2.5 w-2.5 rounded-full bg-[#E6392E] transition-transform duration-200 group-hover:scale-125"
            />
            <span>TOBÍAS AMBROGIO</span>
          </a>

          {/* Zone 2: Live Buenos Aires (GMT-3) Clock */}
          <div
            style={worldTheme ? { color: worldTheme.muted } : undefined}
            className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-[#57534C] tabular-nums whitespace-nowrap lg:flex"
            aria-label={copy.localTimeAria(baTime)}
          >
            <span
              aria-hidden="true"
              style={
                worldTheme
                  ? { backgroundColor: worldTheme.accent }
                  : undefined
              }
              className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#139A63]"
            />
            <span>BUENOS AIRES</span>
            <span
              aria-hidden="true"
              style={worldTheme ? { color: worldTheme.hairline } : undefined}
              className="text-[#C8C0B2]"
            >
              /
            </span>
            <time
              style={worldTheme ? { color: worldTheme.accentText } : undefined}
              className="font-medium text-[#244CE6]"
            >
              {baTime}
            </time>
            <span>(GMT-3)</span>
          </div>

          {/* Zone 3: Desktop 4-Link Navigation + Language Toggle */}
          <div className="hidden items-center gap-6 md:flex shrink-0">
            <nav
              aria-label={copy.mainNavAria}
              className="flex items-center gap-6 shrink-0"
            >
              {NAV_ROUTES.map((item) => {
                const isActive = activeSection === item.id;
                const label = copy[item.id];
                const accentFill = worldTheme ? worldTheme.accent : item.accent;
                const accentLabel = worldTheme
                  ? worldTheme.accentText
                  : item.accent;

                return (
                  <a
                    key={item.id}
                    href={routeToPath(item.route)}
                    onClick={(e) => handleLinkClick(e, item.route)}
                    aria-current={isActive ? 'page' : undefined}
                    data-cursor-color={accentFill}
                    style={
                      worldTheme
                        ? {
                            color: isActive ? worldTheme.ink : worldTheme.muted,
                          }
                        : undefined
                    }
                    className={`group relative inline-flex items-center py-1.5 text-[13px] font-medium tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors ${
                      worldTheme
                        ? 'hover:opacity-100'
                        : isActive
                          ? 'text-[#141413]'
                          : 'text-[#57534C] hover:text-[#141413]'
                    }`}
                  >
                    <span className="roll-link">
                      <span className="roll-link-inner">{label}</span>
                      <span
                        className="roll-link-clone font-semibold"
                        style={{ color: accentLabel }}
                        aria-hidden="true"
                      >
                        {label}
                      </span>
                    </span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: accentFill }}
                        className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Hairline divider + ES / EN Language Switcher */}
            <div
              role="group"
              aria-label={copy.languageAria}
              style={
                worldTheme ? { borderLeftColor: worldTheme.hairline } : undefined
              }
              className="flex items-center gap-1 border-l border-[#E0D9CC] pl-5 font-mono text-[11px] tracking-[0.06em]"
            >
              <button
                type="button"
                onClick={() => onChangeLang('es')}
                aria-pressed={lang === 'es'}
                data-cursor-color={worldTheme ? worldTheme.accent : '#F4B41A'}
                style={
                  worldTheme
                    ? lang === 'es'
                      ? {
                          backgroundColor: worldTheme.accent,
                          color: worldTheme.accentInk,
                        }
                      : { color: worldTheme.muted }
                    : undefined
                }
                className={`min-h-[30px] px-2 transition-all whitespace-nowrap shrink-0 ${
                  worldTheme
                    ? lang === 'es'
                      ? 'font-semibold'
                      : 'hover:opacity-80'
                    : lang === 'es'
                      ? 'bg-[#F4B41A] font-semibold text-[#141413]'
                      : 'text-[#57534C] hover:bg-[#EFE9DC] hover:text-[#141413]'
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                aria-pressed={lang === 'en'}
                data-cursor-color={worldTheme ? worldTheme.accent : '#244CE6'}
                style={
                  worldTheme
                    ? lang === 'en'
                      ? {
                          backgroundColor: worldTheme.accent,
                          color: worldTheme.accentInk,
                        }
                      : { color: worldTheme.muted }
                    : undefined
                }
                className={`min-h-[30px] px-2 transition-all whitespace-nowrap shrink-0 ${
                  worldTheme
                    ? lang === 'en'
                      ? 'font-semibold'
                      : 'hover:opacity-80'
                    : lang === 'en'
                      ? 'bg-[#244CE6] font-semibold text-[#FFFFFF]'
                      : 'text-[#57534C] hover:bg-[#EFE9DC] hover:text-[#141413]'
                }`}
              >
                EN
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? copy.closeMenuAria : copy.openMenuAria}
            style={
              worldTheme
                ? {
                    backgroundColor: worldTheme.ink,
                    color: worldTheme.bg,
                  }
                : undefined
            }
            className="inline-flex min-h-[38px] items-center bg-[#141413] px-3 font-mono text-xs uppercase tracking-[0.08em] text-[#FAF7F0] whitespace-nowrap shrink-0 md:hidden"
          >
            {mobileMenuOpen ? copy.closeMenu : copy.openMenu}
          </button>
        </div>
      </header>

      {/* Full-Screen Colorful Mobile Editorial Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={copy.mobileNavAria}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#1A297A] px-6 py-5 text-[#FAF7F0] md:hidden"
          >
            <div className="flex h-10 items-center justify-between border-b border-[#FAF7F0]/20 pb-4">
              <span className="font-display text-lg font-bold uppercase tracking-[0.04em]">
                TOBÍAS AMBROGIO
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label={copy.closeMenuAria}
                className="min-h-[40px] bg-[#F4B41A] px-3 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#141413]"
              >
                {copy.closeMenu}
              </button>
            </div>

            <nav
              aria-label={copy.mobileNavAria}
              className="my-auto flex flex-col divide-y divide-[#FAF7F0]/15"
            >
              {NAV_ROUTES.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={routeToPath(item.route)}
                    onClick={(e) => handleLinkClick(e, item.route)}
                    aria-current={isActive ? 'page' : undefined}
                    className="flex items-baseline justify-between py-5"
                  >
                    <span className="font-display text-4xl font-bold uppercase tracking-tight">
                      {copy[item.id]}
                    </span>
                    <span
                      style={{ color: item.accent === '#244CE6' ? '#F4B41A' : item.accent }}
                      className="font-mono text-xs font-semibold tabular-nums"
                    >
                      0{idx + 1}
                    </span>
                  </a>
                );
              })}
            </nav>

            <div className="border-t border-[#FAF7F0]/20 pt-5 font-mono text-[11px] text-[#FAF7F0]/80">
              <div
                role="group"
                aria-label={copy.languageAria}
                className="mb-4 flex items-center gap-3"
              >
                <button
                  type="button"
                  onClick={() => onChangeLang('es')}
                  aria-pressed={lang === 'es'}
                  className={`min-h-[40px] border px-3.5 text-xs font-semibold uppercase tracking-wider ${
                    lang === 'es'
                      ? 'border-[#F4B41A] bg-[#F4B41A] text-[#141413]'
                      : 'border-[#FAF7F0]/30 text-[#FAF7F0]'
                  }`}
                >
                  ESPAÑOL
                </button>
                <button
                  type="button"
                  onClick={() => onChangeLang('en')}
                  aria-pressed={lang === 'en'}
                  className={`min-h-[40px] border px-3.5 text-xs font-semibold uppercase tracking-wider ${
                    lang === 'en'
                      ? 'border-[#F4B41A] bg-[#F4B41A] text-[#141413]'
                      : 'border-[#FAF7F0]/30 text-[#FAF7F0]'
                  }`}
                >
                  ENGLISH
                </button>
              </div>

              <div className="flex items-center justify-between tabular-nums">
                <span>BUENOS AIRES, AR</span>
                <span className="text-[#F4B41A]">{baTime} (GMT-3)</span>
              </div>
              <p className="mt-2 truncate text-[#FAF7F0]">
                {DESIGNER_PROFILE.email}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
