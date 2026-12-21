/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { PROJECTS } from './data/projects';
import { normalizeLanguage, UI_COPY, type Language } from './data/i18n';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SculpturalCursor } from './components/SculpturalCursor';
import { HomeView } from './views/HomeView';
import { ProjectsView } from './views/ProjectsView';
import { ProjectDetailView } from './views/ProjectDetailView';
import { AboutView } from './views/AboutView';
import { ContactView } from './views/ContactView';
import {
  getProjectBySlug,
  parseRoute,
  routeToPath,
  type PortfolioRoute,
} from './utils/portfolio';
import { getProjectWorldTheme } from './utils/projectWorlds';

const LANG_STORAGE_KEY = 'tobias_portfolio_lang';

export default function App() {
  const [route, setRoute] = useState<PortfolioRoute>(() =>
    parseRoute(window.location.pathname, PROJECTS)
  );

  const [lang, setLang] = useState<Language>(() => {
    try {
      return normalizeLanguage(window.localStorage.getItem(LANG_STORAGE_KEY));
    } catch {
      return 'es';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = UI_COPY[lang].pageTitle;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }, [lang]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRoute(window.location.pathname, PROJECTS));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((nextRoute: PortfolioRoute) => {
    const nextPath = routeToPath(nextRoute);
    if (window.location.pathname !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const activeProject =
    route.page === 'proyecto-detalle'
      ? getProjectBySlug(route.slug, PROJECTS)
      : undefined;

  const activeWorld = activeProject
    ? getProjectWorldTheme(activeProject.slug)
    : null;

  useEffect(() => {
    document.body.style.backgroundColor = activeWorld ? activeWorld.bg : '#FAF7F0';
    return () => {
      document.body.style.backgroundColor = '#FAF7F0';
    };
  }, [activeWorld]);

  return (
    <div
      style={
        activeWorld
          ? { backgroundColor: activeWorld.bg, color: activeWorld.ink }
          : undefined
      }
      className="min-h-screen bg-[#FAF7F0] text-[#141413] transition-colors duration-500"
    >
      <SculpturalCursor />
      <Header
        route={route}
        lang={lang}
        worldTheme={activeWorld}
        onChangeLang={setLang}
        onNavigate={navigate}
      />

      <main id="contenido-principal">
        <AnimatePresence mode="wait">
          {route.page === 'inicio' && (
            <HomeView key="inicio" lang={lang} onNavigate={navigate} />
          )}

          {route.page === 'proyectos' && (
            <ProjectsView key="proyectos" lang={lang} onNavigate={navigate} />
          )}

          {route.page === 'proyecto-detalle' && activeProject && activeWorld && (
            <ProjectDetailView
              key={`proyecto-${activeProject.slug}`}
              project={activeProject}
              world={activeWorld}
              lang={lang}
              onNavigate={navigate}
            />
          )}

          {route.page === 'sobre-mi' && (
            <AboutView key="sobre-mi" lang={lang} onNavigate={navigate} />
          )}

          {route.page === 'contacto' && (
            <ContactView key="contacto" lang={lang} />
          )}
        </AnimatePresence>
      </main>

      {route.page !== 'contacto' && (
        <Footer lang={lang} worldTheme={activeWorld} onNavigate={navigate} />
      )}
    </div>
  );
}
