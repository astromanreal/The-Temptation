import React from 'react';
import { Clock, ExternalLink, MapPin, ShieldCheck, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { COORDINATES, IMAGES, SAMPLE_REVIEWS } from '../data/storeData';
import { SafeImage } from '../components/SafeImage';

export const AboutPage: React.FC = () => {
  const { storeDetails, openEditor } = useStore();

  const rhythm = [
    {
      period: '06:00 – 11:30',
      label: 'Morning Flights & Breakfast',
      note: 'Bun maska, ginger chai, masala omelettes, aloo parathas, and hot cappuccinos.',
    },
    {
      period: '12:00 – 16:30',
      label: 'Midday Indian Meals',
      note: 'Butter chicken platters, paneer masala meal boxes, dum biryani, and dal tadka bowls.',
    },
    {
      period: '17:00 – 22:30',
      label: 'Evening Cafe & Hangout',
      note: 'Grilled burgers, kathi rolls, loaded fries, thick cold coffee shakes, and warm brownies.',
    },
    {
      period: '23:00 – 05:30',
      label: 'Late-Night 24x7 Service',
      note: 'Full menu cooked fresh for red-eye arrivals, shift crews, and late-night cravings.',
    },
  ];

  return (
    <div className="page-enter">
      {/* Story Hero */}
      <section className="hairline-b py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p
                className="text-xs font-semibold"
                style={{ color: 'var(--accent-amber)' }}
              >
                Our Story · Dabolim, Goa
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-5xl">
                Built so nobody leaves Dabolim hungry at any hour.
              </h1>
              <p
                className="mt-5 text-sm leading-relaxed sm:text-base"
                style={{ color: 'var(--text-secondary)' }}
              >
                {storeDetails.ownerStory}
              </p>
              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-2.5">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: 'var(--accent-amber)' }}
                  />
                  <div>
                    <p className="text-sm font-semibold">True 24x7 Kitchen</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      Cooked to order day and night.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: 'var(--accent-amber)' }}
                  />
                  <div>
                    <p className="text-sm font-semibold">Clean &amp; Travel-Ready</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      Sturdy takeaway boxes for journeys.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="surface-card h-full min-h-[280px] overflow-hidden rounded-xl">
                <SafeImage
                  src={IMAGES.exteriorNight}
                  alt="Warm glowing night exterior of The Temptation Dabolim food shop in Goa"
                  fallbackTitle="The Temptation Dabolim Exterior"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 24x7 Rhythm Grid */}
          <div className="hairline-t mt-12 pt-10">
            <h2 className="text-2xl font-semibold tracking-tight">
              Around-the-clock kitchen rhythm
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {rhythm.map((slot) => (
                <div key={slot.period} className="surface-card rounded-xl p-5">
                  <p
                    className="font-mono text-xs font-medium tabular-nums"
                    style={{ color: 'var(--accent-amber)' }}
                  >
                    {slot.period}
                  </p>
                  <h3 className="mt-2 font-sans text-sm font-semibold">
                    {slot.label}
                  </h3>
                  <p
                    className="mt-1.5 text-xs leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {slot.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Google Rating Summary + Write Review CTA */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="surface-card rounded-xl p-6 sm:p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-5">
                <div
                  className="surface-subtle flex h-20 w-24 shrink-0 flex-col items-center justify-center rounded-xl"
                >
                  <span className="font-display text-3xl font-semibold tabular-nums">
                    {storeDetails.googleRating}
                  </span>
                  <div className="mt-0.5 flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3 w-3 fill-current"
                        style={{ color: 'var(--accent-gold)' }}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <p
                    className="text-xs font-semibold"
                    style={{ color: 'var(--accent-amber)' }}
                  >
                    Google Rating Placeholder ({storeDetails.reviewCount} reviews)
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                    Visited us recently?
                  </h2>
                  <p
                    className="mt-1 text-sm"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Share your experience with fellow travellers and Dabolim locals.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={COORDINATES.googleMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex h-11 items-center gap-2 rounded-lg px-5 text-sm font-semibold whitespace-nowrap shrink-0"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Write a Review on Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={openEditor}
                  className="btn-outline inline-flex h-11 items-center rounded-lg px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Edit Rating
                </button>
              </div>
            </div>
          </div>

          {/* All Sample Reviews */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SAMPLE_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="surface-card flex h-full flex-col rounded-xl p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < review.rating ? 'fill-current' : 'opacity-25'}`}
                        style={{ color: 'var(--accent-gold)' }}
                      />
                    ))}
                  </div>
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {review.when}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-medium">
                  “{review.highlight}”
                </h3>
                <p
                  className="mt-2 flex-1 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {review.text}
                </p>
                <div
                  className="hairline-t mt-5 pt-3.5 text-xs"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {review.author}
                  </span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{review.role}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
