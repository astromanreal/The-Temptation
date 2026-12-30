import React from 'react';
import {
  ArrowRight,
  Clock,
  Coffee,
  MessageCircle,
  Phone,
  ShoppingBag,
  Star,
  MapPin,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  buildTelHref,
  buildWhatsAppUrl,
  COORDINATES,
  formatRupees,
  IMAGES,
  SAMPLE_REVIEWS,
} from '../data/storeData';
import { SafeImage } from '../components/SafeImage';
import { OwnerPhotoFrame } from '../components/OwnerPhotoFrame';

export const HomePage: React.FC = () => {
  const {
    storeDetails,
    menuItems,
    navigate,
    setSelectedMenuCategory,
    openEditor,
  } = useStore();

  const featuredItems = menuItems.filter((item) => item.featured).slice(0, 6);
  const whatsappHref = buildWhatsAppUrl(
    storeDetails.whatsappDigits,
    `Hi ${storeDetails.brandName} Dabolim! I'd like to check availability and place a 24x7 order.`
  );

  const highlights = [
    {
      icon: Clock,
      title: 'Open 24x7 Daily',
      detail: 'Hot kitchen & fresh coffee around the clock, even at 3 AM.',
    },
    {
      icon: ShoppingBag,
      title: 'Dine-In & Takeaway',
      detail: 'Relaxed cafe seating or sealed fast packaging for travel.',
    },
    {
      icon: MapPin,
      title: 'Dabolim, Goa',
      detail: `Minutes from the airport corridor · ${COORDINATES.label}`,
    },
    {
      icon: Coffee,
      title: '7 Menu Sections',
      detail: 'Breakfast, burgers, rolls, snacks, Indian meals, shakes & desserts.',
    },
  ];

  return (
    <div className="page-enter">
      {/* Hero Banner */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Hero Copy */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p
                className="text-xs font-semibold tracking-wide"
                style={{ color: 'var(--accent-amber)' }}
              >
                Dabolim, Goa · Open 24 Hours, 7 Days a Week
              </p>
              <h1
                className="mt-3 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]"
                style={{ color: 'var(--text-primary)' }}
              >
                Fresh food, warm coffee &amp; midnight bites — always open.
              </h1>
              <p
                className="mt-5 max-w-lg text-base leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {storeDetails.tagline}
              </p>

              {/* Primary Hero Actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex h-11 items-center gap-2 rounded-lg px-5 text-sm font-semibold whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Order</span>
                </a>
                <a
                  href={buildTelHref(storeDetails.phoneHref)}
                  className="btn-outline inline-flex h-11 items-center gap-2 rounded-lg px-5 text-sm font-semibold whitespace-nowrap shrink-0"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Now</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedMenuCategory('All');
                    navigate('menu');
                  }}
                  className="inline-flex h-11 items-center gap-1.5 px-2 text-sm font-semibold underline underline-offset-4 transition-opacity hover:opacity-80 whitespace-nowrap shrink-0 cursor-pointer"
                  style={{ color: 'var(--accent-amber)' }}
                >
                  <span>Explore Menu</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              {/* Quiet trust metadata */}
              <div
                className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs"
                style={{ color: 'var(--text-muted)' }}
              >
                <span className="inline-flex items-center gap-1 font-medium" style={{ color: 'var(--text-primary)' }}>
                  <Star className="h-3.5 w-3.5 fill-current" style={{ color: 'var(--accent-gold)' }} />
                  <span className="tabular-nums">{storeDetails.googleRating}</span>
                  <span style={{ color: 'var(--text-muted)' }}>
                    ({storeDetails.reviewCount} reviews · editable)
                  </span>
                </span>
                <span aria-hidden="true">·</span>
                <span>Dine-in &amp; Takeaway</span>
                <span aria-hidden="true">·</span>
                <span>Bulk Orders Welcome</span>
              </div>
            </div>

            {/* Hero Image */}
            <div className="lg:col-span-6">
              <div className="surface-card relative h-full min-h-[280px] overflow-hidden rounded-xl sm:min-h-[380px]">
                <SafeImage
                  src={IMAGES.heroSpread}
                  alt="Appetizing 24x7 spread at The Temptation Dabolim featuring burger, wrap, iced coffee, fries, and dessert"
                  loading="eager"
                  fallbackTitle="The Temptation Dabolim Spread"
                  className="h-full w-full object-cover"
                />
                <div
                  className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 sm:p-6"
                >
                  <p className="text-xs font-medium text-[#f5d08a]">
                    All-day breakfast to late-night comfort food
                  </p>
                  <p className="mt-0.5 font-display text-lg font-medium text-white">
                    The Temptation Dabolim · Complete Food Shop
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Highlights Strip */}
          <div className="hairline-t hairline-b mt-12 grid grid-cols-1 gap-6 py-7 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3">
                  <Icon
                    className="mt-0.5 h-5 w-5 shrink-0"
                    style={{ color: 'var(--accent-amber)' }}
                  />
                  <div>
                    <h2
                      className="font-sans text-sm font-semibold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {item.title}
                    </h2>
                    <p
                      className="mt-1 text-xs leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Food & Beverage Grid */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p
                className="text-xs font-semibold"
                style={{ color: 'var(--accent-amber)' }}
              >
                Signature Kitchen Picks
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
                Featured food &amp; beverages
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedMenuCategory('All');
                navigate('menu');
              }}
              className="btn-outline inline-flex h-10 items-center gap-2 self-start rounded-lg px-4 text-xs font-semibold sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View Full Menu</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredItems.map((item) => (
              <article
                key={item.id}
                className="surface-card surface-card-hover flex h-full flex-col overflow-hidden rounded-xl"
              >
                <button
                  type="button"
                  onClick={() => {
                    setSelectedMenuCategory(item.category);
                    navigate('menu');
                  }}
                  className="block aspect-[4/3] w-full overflow-hidden text-left cursor-pointer"
                >
                  <SafeImage
                    src={item.imageUrl}
                    alt={item.name}
                    fallbackTitle={item.name}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                </button>
                <div className="flex flex-1 flex-col p-5">
                  <div
                    className="flex items-center gap-2 text-xs"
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
                  </div>
                  <h3 className="mt-2 font-sans text-base font-semibold leading-snug">
                    {item.name}
                  </h3>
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
                      className="text-xs font-semibold underline underline-offset-4 transition-opacity hover:opacity-80"
                      style={{ color: 'var(--accent-amber)' }}
                    >
                      Order on WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Owner Welcome Card */}
      <section
        className="hairline-t py-14 sm:py-16"
        style={{ backgroundColor: 'var(--bg-subtle)' }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="surface-card overflow-hidden rounded-xl p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <OwnerPhotoFrame className="aspect-[4/4] w-full max-w-[320px] mx-auto lg:mx-0" />
              </div>
              <div className="lg:col-span-8">
                <p
                  className="text-xs font-semibold"
                  style={{ color: 'var(--accent-amber)' }}
                >
                  A Note from the Owner
                </p>
                <h2 className="mt-2 text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
                  “{storeDetails.ownerQuote}”
                </h2>
                <div
                  className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {storeDetails.ownerName}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{storeDetails.ownerTitle}</span>
                  <span aria-hidden="true">·</span>
                  <span>{storeDetails.ownerYears}</span>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('gallery')}
                    className="btn-primary inline-flex h-10 items-center gap-2 rounded-lg px-5 text-xs font-semibold cursor-pointer"
                  >
                    <span>Read Owner Story &amp; Gallery</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={openEditor}
                    className="btn-outline inline-flex h-10 items-center rounded-lg px-4 text-xs font-semibold cursor-pointer"
                  >
                    Edit Owner Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Customer Reviews */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p
                className="text-xs font-semibold"
                style={{ color: 'var(--accent-amber)' }}
              >
                Sample Guest Feedback · {storeDetails.googleRating} / 5 Rating
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
                Loved by flyers &amp; Dabolim locals
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('about')}
              className="text-xs font-semibold underline underline-offset-4 hover:opacity-80 self-start sm:self-auto cursor-pointer"
              style={{ color: 'var(--accent-amber)' }}
            >
              See all reviews &amp; rate us
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SAMPLE_REVIEWS.slice(0, 3).map((review) => (
              <article
                key={review.id}
                className="surface-card flex h-full flex-col rounded-xl p-6"
              >
                <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < review.rating ? 'fill-current' : 'opacity-25'}`}
                      style={{ color: 'var(--accent-gold)' }}
                    />
                  ))}
                </div>
                <p className="mt-3 font-display text-lg font-medium leading-snug">
                  “{review.highlight}”
                </p>
                <p
                  className="mt-2.5 flex-1 text-sm leading-relaxed"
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
                  <span>{review.when}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
