import React from 'react';
import { MessageCircle, Navigation, Phone, SlidersHorizontal } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  buildTelHref,
  buildWhatsAppUrl,
  COORDINATES,
  type PageId,
} from '../data/storeData';

const FOOTER_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery & Owner' },
  { id: 'about', label: 'About & Reviews' },
  { id: 'contact', label: 'Contact & Location' },
];

export const Footer: React.FC = () => {
  const { storeDetails, navigate, openEditor } = useStore();

  const whatsappHref = buildWhatsAppUrl(
    storeDetails.whatsappDigits,
    `Hi ${storeDetails.brandName} Dabolim! I would like to place an order or ask about your 24x7 menu.`
  );

  return (
    <footer
      className="hairline-t py-14"
      style={{ backgroundColor: 'var(--bg-canvas)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                navigate('home');
              }}
              className="font-display text-2xl font-semibold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              {storeDetails.brandName}
            </a>
            <p
              className="mt-1 text-xs font-medium"
              style={{ color: 'var(--accent-amber)' }}
            >
              Dabolim, Goa · Open 24x7 All Days
            </p>
            <p
              className="mt-3 max-w-sm text-sm leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              Complete 24-hour food shop serving all-day breakfast, burgers, kathi
              rolls, snacks, Indian meals, shakes, coffee, and desserts for dine-in
              and quick takeaway.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={buildTelHref(storeDetails.phoneHref)}
                className="btn-outline inline-flex h-10 items-center gap-2 rounded-lg px-4 text-xs font-semibold whitespace-nowrap shrink-0"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call 24x7</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex h-10 items-center gap-2 rounded-lg px-4 text-xs font-semibold whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp Order</span>
              </a>
            </div>
          </div>

          {/* Pages Column */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
              Explore Pages
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              {FOOTER_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.id);
                    }}
                    className="transition-colors hover:opacity-80"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Details Column */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
              Visit & Contact
            </h3>
            <div
              className="mt-3 space-y-2 text-sm leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              <p>{storeDetails.streetAddress}</p>
              <p>{storeDetails.areaLine}</p>
              <p className="font-mono text-xs tabular-nums" style={{ color: 'var(--text-muted)' }}>
                GPS: {COORDINATES.label}
              </p>
              <p className="tabular-nums">Phone: {storeDetails.phoneDisplay}</p>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium">
              <a
                href={COORDINATES.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:opacity-80"
                style={{ color: 'var(--accent-amber)' }}
              >
                <Navigation className="h-3.5 w-3.5" />
                <span>Directions</span>
              </a>
              <button
                type="button"
                onClick={openEditor}
                className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:opacity-80 cursor-pointer"
                style={{ color: 'var(--text-secondary)' }}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Edit Placeholders</span>
              </button>
            </div>
          </div>
        </div>

        <div
          className="hairline-t mt-12 flex flex-col items-start justify-between gap-3 pt-6 text-xs sm:flex-row sm:items-center"
          style={{ color: 'var(--text-muted)' }}
        >
          <p>
            © {new Date().getFullYear()} {storeDetails.fullName}. All rights reserved.
          </p>
          <p>
            Sample prices, phone, address, rating, and owner details are editable placeholders.
          </p>
        </div>
      </div>
    </footer>
  );
};
