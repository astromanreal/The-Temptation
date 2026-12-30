import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  DEFAULT_MENU_ITEMS,
  DEFAULT_STORE_DETAILS,
  type MenuItem,
  type PageId,
  type StoreDetails,
} from '../data/storeData';

export type ThemeMode = 'dark' | 'light';

interface StoreContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  activePage: PageId;
  navigate: (page: PageId) => void;
  storeDetails: StoreDetails;
  updateStoreDetails: (patch: Partial<StoreDetails>) => void;
  menuItems: MenuItem[];
  updateMenuPrice: (id: string, price: number) => void;
  resetAllDefaults: () => void;
  isEditorOpen: boolean;
  openEditor: () => void;
  closeEditor: () => void;
  selectedMenuCategory: string;
  setSelectedMenuCategory: (cat: string) => void;
}

const THEME_KEY = 'temptation_theme';
const DETAILS_KEY = 'temptation_store_details_v1';
const MENU_PRICES_KEY = 'temptation_menu_prices_v1';

const PAGE_TITLES: Record<PageId, { title: string; description: string }> = {
  home: {
    title: 'The Temptation Dabolim – 24x7 Complete Food Shop in Goa',
    description:
      'Open 24x7 in Dabolim, Goa (15.3866256, 73.8440025). Enjoy dine-in and takeaway all-day breakfast, burgers, rolls, Indian meals, shakes, coffee, and desserts.',
  },
  menu: {
    title: 'Menu – The Temptation Dabolim 24x7 Food Shop',
    description:
      'Explore our full 24x7 menu in Dabolim, Goa: all-day breakfast, burgers, sandwiches, kathi rolls, fast food snacks, Indian meals, shakes, coffee, and desserts in ₹.',
  },
  gallery: {
    title: 'Gallery & Owner – The Temptation Dabolim',
    description:
      'Meet the owner and browse photos of our outlet, late-night bites, signature dishes, and glowing evening exterior in Dabolim, Goa.',
  },
  about: {
    title: 'About & Reviews – The Temptation Dabolim',
    description:
      'Discover the story of The Temptation Dabolim, read customer reviews, and leave us a review on Google Maps.',
  },
  contact: {
    title: 'Contact & Location – The Temptation Dabolim (24x7)',
    description:
      'Call, WhatsApp, get directions, or submit a bulk order inquiry for The Temptation Dabolim at 15.3866256, 73.8440025 in Goa.',
  },
};

const VALID_PAGES: PageId[] = ['home', 'menu', 'gallery', 'about', 'contact'];

function parseHashPage(): PageId {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (VALID_PAGES.includes(raw as PageId)) {
    return raw as PageId;
  }
  return 'home';
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem(THEME_KEY);
    return saved === 'light' ? 'light' : 'dark';
  });

  const [activePage, setActivePage] = useState<PageId>(() => parseHashPage());
  const [selectedMenuCategory, setSelectedMenuCategory] = useState<string>('All');
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  const [storeDetails, setStoreDetails] = useState<StoreDetails>(() => {
    if (typeof window === 'undefined') return DEFAULT_STORE_DETAILS;
    try {
      const raw = window.localStorage.getItem(DETAILS_KEY);
      if (!raw) return DEFAULT_STORE_DETAILS;
      return { ...DEFAULT_STORE_DETAILS, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_STORE_DETAILS;
    }
  });

  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    if (typeof window === 'undefined') return DEFAULT_MENU_ITEMS;
    try {
      const raw = window.localStorage.getItem(MENU_PRICES_KEY);
      if (!raw) return DEFAULT_MENU_ITEMS;
      const overrides: Record<string, number> = JSON.parse(raw);
      return DEFAULT_MENU_ITEMS.map((item) =>
        typeof overrides[item.id] === 'number' && overrides[item.id] >= 0
          ? { ...item, price: overrides[item.id] }
          : item
      );
    } catch {
      return DEFAULT_MENU_ITEMS;
    }
  });

  // Sync theme to document root and localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  // Listen for hash navigation changes
  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(parseHashPage());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update document title and meta description for SEO
  useEffect(() => {
    const meta = PAGE_TITLES[activePage];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [activePage]);

  const setTheme = useCallback((mode: ThemeMode) => {
    setThemeState(mode);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const navigate = useCallback((page: PageId) => {
    setActivePage(page);
    const targetHash = page === 'home' ? '#home' : `#${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const updateStoreDetails = useCallback((patch: Partial<StoreDetails>) => {
    setStoreDetails((prev) => {
      const next = { ...prev, ...patch };
      try {
        window.localStorage.setItem(DETAILS_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  }, []);

  const updateMenuPrice = useCallback((id: string, price: number) => {
    const safePrice = Number.isFinite(price) && price >= 0 ? Math.round(price) : 0;
    setMenuItems((prev) => {
      const next = prev.map((item) => (item.id === id ? { ...item, price: safePrice } : item));
      const overrides: Record<string, number> = {};
      next.forEach((item) => {
        const def = DEFAULT_MENU_ITEMS.find((d) => d.id === item.id);
        if (def && def.price !== item.price) {
          overrides[item.id] = item.price;
        }
      });
      try {
        window.localStorage.setItem(MENU_PRICES_KEY, JSON.stringify(overrides));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const resetAllDefaults = useCallback(() => {
    setStoreDetails(DEFAULT_STORE_DETAILS);
    setMenuItems(DEFAULT_MENU_ITEMS);
    try {
      window.localStorage.removeItem(DETAILS_KEY);
      window.localStorage.removeItem(MENU_PRICES_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  return (
    <StoreContext.Provider
      value={{
        theme,
        toggleTheme,
        setTheme,
        activePage,
        navigate,
        storeDetails,
        updateStoreDetails,
        menuItems,
        updateMenuPrice,
        resetAllDefaults,
        isEditorOpen,
        openEditor: () => setIsEditorOpen(true),
        closeEditor: () => setIsEditorOpen(false),
        selectedMenuCategory,
        setSelectedMenuCategory,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
