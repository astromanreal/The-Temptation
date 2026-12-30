import React from 'react';
import { ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildTelHref, COORDINATES } from '../data/storeData';

interface SatelliteMapStripProps {
  variant?: 'strip' | 'full';
}

export const SatelliteMapStrip: React.FC<SatelliteMapStripProps> = ({ variant = 'strip' }) => {
  const { storeDetails, openEditor } = useStore();

  if (variant === 'full') {
    return (
      <section aria-label="Satellite map location" className="w-full">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium" style={{ color: 'var(--accent-amber)' }}>
              Extra Zoomed-In Satellite View · Dabolim, Goa
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight">
              Exact Shop Location
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs tabular-nums" style={{ color: 'var(--text-muted)' }}>
              {COORDINATES.label}
            </span>
            <a
              href={COORDINATES.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex h-10 items-center gap-2 rounded-lg px-4 text-xs font-semibold whitespace-nowrap shrink-0"
            >
              <Navigation className="h-3.5 w-3.5" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>

        <div className="surface-card overflow-hidden rounded-xl">
          <div className="relative h-[380px] sm:h-[460px] w-full">
            <iframe
              title="The Temptation Dabolim Satellite View Map"
              src={COORDINATES.satelliteEmbedUrl}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Find us on Google Maps satellite view"
      className="hairline-t py-14 sm:py-16"
      style={{ backgroundColor: 'var(--bg-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="text-xs font-medium" style={{ color: 'var(--accent-amber)' }}>
              Open 24 Hours · Satellite View
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight">
              Find us right off Dabolim, Goa
            </h2>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {storeDetails.streetAddress}
              <br />
              {storeDetails.areaLine}
            </p>
            <div
              className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs"
              style={{ color: 'var(--text-muted)' }}
            >
              <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                <MapPin className="h-3.5 w-3.5" style={{ color: 'var(--accent-coral)' }} />
                {COORDINATES.label}
              </span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={openEditor}
                className="underline underline-offset-4 transition-colors hover:opacity-80 cursor-pointer"
                style={{ color: 'var(--accent-amber)' }}
              >
                Edit address
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={COORDINATES.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex h-11 items-center gap-2 rounded-lg px-5 text-sm font-semibold whitespace-nowrap shrink-0"
              >
                <Navigation className="h-4 w-4" />
                <span>Get Directions</span>
              </a>
              <a
                href={buildTelHref(storeDetails.phoneHref)}
                className="btn-outline inline-flex h-11 items-center gap-2 rounded-lg px-4 text-sm font-medium whitespace-nowrap shrink-0"
              >
                <Phone className="h-4 w-4" />
                <span>Call Now</span>
              </a>
              <a
                href={COORDINATES.googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-1.5 px-2 text-xs font-medium underline underline-offset-4 transition-opacity hover:opacity-80"
                style={{ color: 'var(--text-secondary)' }}
              >
                <span>Open Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="surface-card h-full min-h-[280px] overflow-hidden rounded-xl">
              <iframe
                title="The Temptation Dabolim Zoomed Satellite Map"
                src={COORDINATES.satelliteEmbedUrl}
                className="h-full min-h-[280px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
