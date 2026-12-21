import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { UI_COPY, type Language } from '../data/i18n';

export interface LightboxImageItem {
  src: string;
  alt: string;
  caption: string;
}

interface LightboxModalProps {
  lang: Language;
  image: LightboxImageItem | null;
  gallery?: LightboxImageItem[];
  activeIndex?: number;
  onSelectIndex?: (nextIndex: number) => void;
  onClose: () => void;
}

export function LightboxModal({
  lang,
  image,
  gallery,
  activeIndex = 0,
  onSelectIndex,
  onClose,
}: LightboxModalProps) {
  const copy = UI_COPY[lang].detail;
  const hasGalleryNav =
    Boolean(gallery && gallery.length > 1 && onSelectIndex);

  const handlePrev = () => {
    if (!gallery || !onSelectIndex) return;
    onSelectIndex((activeIndex - 1 + gallery.length) % gallery.length);
  };

  const handleNext = () => {
    if (!gallery || !onSelectIndex) return;
    onSelectIndex((activeIndex + 1) % gallery.length);
  };

  useEffect(() => {
    if (!image) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (hasGalleryNav && event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
      } else if (hasGalleryNav && event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [image, hasGalleryNav, activeIndex, gallery, onClose, onSelectIndex]);

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={image.caption}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#111111]/95 p-5 sm:p-8"
        >
          <div className="flex items-center justify-between gap-4 border-b border-[#F8F8F7]/20 pb-4 text-[#F8F8F7]">
            <div className="flex min-w-0 items-center gap-3">
              {hasGalleryNav && gallery && (
                <span className="shrink-0 font-mono text-xs text-[#F8F8F7]/60 tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(gallery.length).padStart(2, '0')}
                </span>
              )}
              <p className="truncate font-mono text-xs uppercase tracking-wider text-[#F8F8F7]/85">
                {image.caption}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.lightboxClose}
              className="min-h-[40px] shrink-0 border border-[#F8F8F7]/30 px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-[#F8F8F7] transition-colors hover:bg-[#F8F8F7] hover:text-[#111111]"
            >
              {copy.lightboxClose}
            </button>
          </div>

          <div
            className="relative my-auto flex max-h-[78vh] items-center justify-center gap-4 py-6"
            onClick={(e) => e.stopPropagation()}
          >
            {hasGalleryNav && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label={lang === 'es' ? 'Foto anterior' : 'Previous photo'}
                className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#F8F8F7]/30 font-mono text-base text-[#F8F8F7] transition-colors hover:bg-[#F8F8F7] hover:text-[#111111]"
              >
                ←
              </button>
            )}

            <img
              src={image.src}
              alt={image.alt}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] max-w-[calc(100%-7rem)] bg-[#F0F0ED] object-contain sm:max-w-[calc(100%-8rem)]"
            />

            {hasGalleryNav && (
              <button
                type="button"
                onClick={handleNext}
                aria-label={lang === 'es' ? 'Foto siguiente' : 'Next photo'}
                className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#F8F8F7]/30 font-mono text-base text-[#F8F8F7] transition-colors hover:bg-[#F8F8F7] hover:text-[#111111]"
              >
                →
              </button>
            )}
          </div>

          <div className="text-center font-mono text-[11px] uppercase tracking-wider text-[#F8F8F7]/60">
            {hasGalleryNav
              ? lang === 'es'
                ? '← / → PARA RECORRER · ESC PARA CERRAR'
                : '← / → TO BROWSE · PRESS ESC TO CLOSE'
              : copy.lightboxEsc}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
