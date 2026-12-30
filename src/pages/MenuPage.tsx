import React, { useMemo, useState } from 'react';
import { MessageCircle, Search, SlidersHorizontal } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  buildWhatsAppUrl,
  formatRupees,
  MENU_CATEGORIES,
} from '../data/storeData';
import { SafeImage } from '../components/SafeImage';

export const MenuPage: React.FC = () => {
  const {
    menuItems,
    storeDetails,
    selectedMenuCategory,
    setSelectedMenuCategory,
    openEditor,
  } = useStore();

  const [dietFilter, setDietFilter] = useState<'All' | 'Veg' | 'Non-Veg'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const allTabs = ['All', ...MENU_CATEGORIES];

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      if (selectedMenuCategory !== 'All' && item.category !== selectedMenuCategory) {
        return false;
      }
      if (dietFilter !== 'All' && item.diet !== dietFilter) {
        return false;
      }
      if (q) {
        const hay = `${item.name} ${item.description} ${item.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [menuItems, selectedMenuCategory, dietFilter, searchQuery]);

  return (
    <div className="page-enter">
      {/* Menu Header */}
      <section className="hairline-b py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p
                className="text-xs font-semibold"
                style={{ color: 'var(--accent-amber)' }}
              >
                Served 24 Hours · Dine-In &amp; Takeaway
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-5xl">
                Our Complete Menu
              </h1>
              <p
                className="mt-3 max-w-2xl text-sm leading-relaxed sm:text-base"
                style={{ color: 'var(--text-secondary)' }}
              >
                All prices listed below are in Indian Rupees (₹) and act as editable
                placeholders. Update them anytime with one click to match your printed
                menu board.
              </p>
            </div>
            <button
              type="button"
              onClick={openEditor}
              className="btn-outline inline-flex h-10 items-center gap-2 self-start rounded-lg px-4 text-xs font-semibold whitespace-nowrap shrink-0 sm:self-auto cursor-pointer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Edit Prices (₹)</span>
            </button>
          </div>

          {/* Search + Diet Filter */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-sm">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
                style={{ color: 'var(--text-muted)' }}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search burgers, rolls, biryani, coffee..."
                aria-label="Search menu items"
                className="surface-card h-11 w-full rounded-lg pl-9 pr-4 text-sm"
                style={{ color: 'var(--text-primary)' }}
              />
            </div>

            <div
              className="surface-subtle inline-flex items-center gap-1 self-start rounded-lg p-1"
              role="group"
              aria-label="Filter by dietary preference"
            >
              {(['All', 'Veg', 'Non-Veg'] as const).map((diet) => {
                const active = dietFilter === diet;
                return (
                  <button
                    key={diet}
                    type="button"
                    onClick={() => setDietFilter(diet)}
                    className="h-9 rounded-md px-3.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    style={{
                      backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                      color: active ? 'var(--accent-amber)' : 'var(--text-secondary)',
                    }}
                  >
                    {diet}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 7-Category Interactive Filter Tabs */}
          <div
            className="mt-6 flex items-center gap-2 overflow-x-auto pb-1"
            role="tablist"
            aria-label="Menu categories"
          >
            {allTabs.map((cat) => {
              const active = selectedMenuCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedMenuCategory(cat)}
                  className={`h-10 rounded-lg px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'btn-primary' : 'btn-outline'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div
            className="mb-6 flex items-center justify-between text-xs"
            style={{ color: 'var(--text-muted)' }}
          >
            <span>
              Showing <strong className="tabular-nums" style={{ color: 'var(--text-primary)' }}>{filteredItems.length}</strong>{' '}
              {filteredItems.length === 1 ? 'dish' : 'dishes'}
              {selectedMenuCategory !== 'All' ? ` in ${selectedMenuCategory}` : ''}
            </span>
            {(selectedMenuCategory !== 'All' || dietFilter !== 'All' || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedMenuCategory('All');
                  setDietFilter('All');
                  setSearchQuery('');
                }}
                className="underline underline-offset-4 hover:opacity-80 cursor-pointer"
                style={{ color: 'var(--accent-amber)' }}
              >
                Clear filters
              </button>
            )}
          </div>

          {filteredItems.length === 0 ? (
            <div className="surface-card rounded-xl p-12 text-center">
              <p className="font-display text-xl font-semibold">No dishes match your filter</p>
              <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                Try another category, switch dietary preference, or clear your search.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  className="surface-card surface-card-hover flex h-full flex-col overflow-hidden rounded-xl"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <SafeImage
                      src={item.imageUrl}
                      alt={item.name}
                      fallbackTitle={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div
                      className="flex flex-wrap items-center gap-2 text-xs"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span
                        style={{
                          color:
                            item.diet === 'Veg'
                              ? 'var(--accent-amber)'
                              : 'var(--accent-coral)',
                        }}
                      >
                        {item.diet}
                      </span>
                      {item.timingNote && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{item.timingNote}</span>
                        </>
                      )}
                    </div>
                    <h2 className="mt-2 font-sans text-base font-semibold leading-snug">
                      {item.name}
                    </h2>
                    <p
                      className="mt-1.5 flex-1 text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {item.description}
                    </p>
                    <div className="hairline-t mt-4 flex items-center justify-between pt-3.5">
                      <span
                        className="font-mono text-base font-medium tabular-nums"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {formatRupees(item.price)}
                      </span>
                      <a
                        href={buildWhatsAppUrl(
                          storeDetails.whatsappDigits,
                          `Hi ${storeDetails.brandName} Dabolim! I'd like to order: ${item.name} (${formatRupees(item.price)}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold transition-opacity hover:opacity-80"
                        style={{ color: 'var(--accent-amber)' }}
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>Order</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
