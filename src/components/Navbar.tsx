import React, { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { PageId } from '../data/storeData';

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const { activePage, navigate, theme, toggleTheme } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: PageId) => {
    navigate(id);
    setMobileOpen(false);
  };

  return (
    <header
      className="sticky top-0 z-40 hairline-b backdrop-blur-md transition-colors duration-200"
      style={{ backgroundColor: 'var(--bg-header)' }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display text-lg sm:text-xl font-semibold tracking-tight whitespace-nowrap shrink-0 transition-opacity hover:opacity-85"
          style={{ color: 'var(--text-primary)' }}
        >
          The Temptation
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className="relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors"
                style={{
                  color: isActive ? 'var(--accent-amber)' : 'var(--text-secondary)',
                }}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute inset-x-0 -bottom-[19px] h-[2px]"
                    style={{ backgroundColor: 'var(--accent-amber)' }}
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Prominent Dark / Light Mode Toggle (+ mobile drawer trigger) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={theme === 'dark'}
            className="btn-outline inline-flex h-10 items-center gap-2 rounded-lg px-3 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4" style={{ color: 'var(--accent-gold)' }} />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4" style={{ color: 'var(--accent-amber)' }} />
                <span>Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="btn-outline inline-flex h-10 w-10 items-center justify-center rounded-lg md:hidden shrink-0 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden hairline-t px-4 py-3"
          style={{ backgroundColor: 'var(--bg-canvas)' }}
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className="flex h-11 items-center rounded-lg px-3 text-sm font-medium transition-colors"
                  style={{
                    backgroundColor: isActive ? 'var(--accent-amber-soft)' : 'transparent',
                    color: isActive ? 'var(--accent-amber)' : 'var(--text-primary)',
                  }}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
};
