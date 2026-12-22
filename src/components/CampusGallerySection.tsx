import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CAMPUS_GALLERY } from '../data/campusContent';
import { UniversityImage } from './UniversityImage';

/**
 * Editorial campus photography gallery with figure captions and
 * keyboard-accessible lightbox inspection.
 */
export function CampusGallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % CAMPUS_GALLERY.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + CAMPUS_GALLERY.length) % CAMPUS_GALLERY.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const activePhoto = activeIndex !== null ? CAMPUS_GALLERY[activeIndex] : null;

  return (
    <section
      id="campus-life"
      className="scroll-mt-20 border-b border-[#E5DEC9] bg-[#FAF7F2] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8D6B22] uppercase">
              Campus Life
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#0F1D36] sm:text-4xl">
              Spaces shaped for quiet study, engineering craft, and community.
            </h2>
          </div>
          <p className="text-base leading-relaxed text-[#475569] lg:col-span-5">
            Explore everyday scenes across university quadrangles, reading rooms,
            seminar halls, and engineering workshops. Select any photograph to view it
            in full detail.
          </p>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-12">
          {CAMPUS_GALLERY.map((photo, index) => {
            // Give the first and last photos wider editorial emphasis on desktop
            const colSpanClass =
              index === 0
                ? 'md:col-span-7'
                : index === 1
                ? 'md:col-span-5'
                : index === 2 || index === 3
                ? 'md:col-span-6'
                : index === 4
                ? 'md:col-span-5'
                : 'md:col-span-7';

            const aspectClass = 'aspect-[16/10] md:aspect-auto md:h-[340px]';

            return (
              <figure key={photo.id} className={`group flex flex-col ${colSpanClass}`}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Inspect photograph: ${photo.title}`}
                  className={`relative w-full overflow-hidden rounded-lg border border-[#E2DACB] text-left ${aspectClass}`}
                >
                  <UniversityImage
                    src={photo.imageUrl}
                    alt={photo.imageAlt}
                    fallbackTitle={photo.title}
                    className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1426]/60 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  />
                  <span className="pointer-events-none absolute bottom-3 right-3 rounded bg-[#0A1426]/80 px-2.5 py-1 text-xs font-medium text-[#FAF7F2] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    View Full Photo
                  </span>
                </button>

                <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="font-serif text-base font-semibold text-[#0F1D36]">
                      {photo.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                      {photo.caption}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-[#64748B] tabular-nums">
                    Fig. 0{index + 1}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Dialog */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-photo-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1426]/88 p-4 backdrop-blur-[2px]"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setActiveIndex(null);
            }
          }}
        >
          <div className="animate-fade-up relative w-full max-w-4xl overflow-hidden rounded-lg border border-[#FAF7F2]/15 bg-[#0F1D36] text-[#FAF7F2] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#FAF7F2]/12 px-5 py-3.5">
              <div className="flex items-center gap-2 text-xs text-[#CBD5E1]">
                <span className="font-mono text-[#DFC178] tabular-nums">
                  {activeIndex + 1} / {CAMPUS_GALLERY.length}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activePhoto.location}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close photo viewer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2]/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[#0A1426]">
              <UniversityImage
                src={activePhoto.imageUrl}
                alt={activePhoto.imageAlt}
                fallbackTitle={activePhoto.title}
                priority
                className="h-full w-full"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-6">
              <div className="max-w-2xl">
                <h3
                  id="lightbox-photo-title"
                  className="font-serif text-lg font-semibold text-[#FDFBF8]"
                >
                  {activePhoto.title}
                </h3>
                <p className="mt-1 text-sm text-[#CBD5E1]">{activePhoto.caption}</p>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  Source: {activePhoto.credit}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + CAMPUS_GALLERY.length) %
                        CAMPUS_GALLERY.length
                    )
                  }
                  aria-label="Previous campus photograph"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#FAF7F2]/25 text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2]/10"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % CAMPUS_GALLERY.length)
                  }
                  aria-label="Next campus photograph"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#FAF7F2]/25 text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2]/10"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
