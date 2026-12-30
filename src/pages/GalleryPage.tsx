import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from '../data/storeData';
import { SafeImage } from '../components/SafeImage';
import { OwnerPhotoFrame } from '../components/OwnerPhotoFrame';

export const GalleryPage: React.FC = () => {
  const { storeDetails, openEditor } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <div className="page-enter">
      {/* Dedicated Owner Story Section */}
      <section className="hairline-b py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p
                className="text-xs font-semibold"
                style={{ color: 'var(--accent-amber)' }}
              >
                Gallery &amp; Founder Story
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-5xl">
                Meet the people &amp; plates
              </h1>
            </div>
            <button
              type="button"
              onClick={openEditor}
              className="btn-outline inline-flex h-10 items-center gap-2 self-start rounded-lg px-4 text-xs font-semibold sm:self-auto cursor-pointer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Edit Owner Story</span>
            </button>
          </div>

          <div className="surface-card mt-8 overflow-hidden rounded-xl p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <OwnerPhotoFrame className="aspect-[4/4] w-full max-w-[380px] mx-auto lg:mx-0" />
              </div>
              <div className="lg:col-span-7">
                <p
                  className="text-xs font-semibold"
                  style={{ color: 'var(--accent-amber)' }}
                >
                  {storeDetails.ownerTitle} · {storeDetails.ownerYears}
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                  {storeDetails.ownerName}
                </h2>
                <p
                  className="mt-4 text-base leading-relaxed font-display italic"
                  style={{ color: 'var(--text-primary)' }}
                >
                  “{storeDetails.ownerQuote}”
                </p>
                <p
                  className="mt-4 text-sm leading-relaxed sm:text-base"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {storeDetails.ownerStory}
                </p>
                <div
                  className="hairline-t mt-6 grid grid-cols-1 gap-4 pt-5 sm:grid-cols-3"
                >
                  <div>
                    <p className="font-mono text-lg font-medium tabular-nums">24×7</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      Continuous kitchen hours
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-lg font-medium tabular-nums">7</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      Dedicated food categories
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-lg font-medium tabular-nums">
                      {storeDetails.googleRating} / 5
                    </p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      Editable Google rating
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Photo Grid */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Photo Gallery
            </h2>
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {(['All', ...GALLERY_CATEGORIES] as const).map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setLightboxIndex(null);
                    }}
                    className={`h-9 rounded-lg px-3.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active ? 'btn-primary' : 'btn-outline'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item, idx) => (
              <figure
                key={item.id}
                className="surface-card surface-card-hover overflow-hidden rounded-xl"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="block w-full text-left cursor-zoom-in"
                  aria-label={`Open photo: ${item.title}`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <SafeImage
                      src={item.imageUrl}
                      alt={item.alt}
                      fallbackTitle={item.title}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="p-5">
                    <p
                      className="text-xs font-medium"
                      style={{ color: 'var(--accent-amber)' }}
                    >
                      {item.category}
                    </p>
                    <h3 className="mt-1 font-sans text-base font-semibold">
                      {item.title}
                    </h3>
                    <p
                      className="mt-1 text-xs leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {item.caption}
                    </p>
                  </figcaption>
                </button>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
        >
          <button
            type="button"
            aria-label="Close photo preview"
            onClick={() => setLightboxIndex(null)}
            className="absolute inset-0 cursor-pointer"
          />

          <div className="relative z-10 w-full max-w-4xl">
            <div className="mb-3 flex items-center justify-between text-white">
              <p className="text-xs font-medium tabular-nums text-white/75">
                {lightboxIndex + 1} / {visibleItems.length} · {activeLightboxItem.category}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-xl bg-black">
              <SafeImage
                src={activeLightboxItem.imageUrl}
                alt={activeLightboxItem.alt}
                loading="eager"
                className="max-h-[70vh] w-full object-contain"
              />
              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/65 text-white transition-colors hover:bg-black/85 cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/65 text-white transition-colors hover:bg-black/85 cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="mt-3 text-white">
              <h3 className="font-display text-xl font-semibold">
                {activeLightboxItem.title}
              </h3>
              <p className="mt-1 text-sm text-white/75">{activeLightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
