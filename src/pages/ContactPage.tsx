import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
  SlidersHorizontal,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  buildTelHref,
  buildWhatsAppUrl,
  COORDINATES,
} from '../data/storeData';
import { SatelliteMapStrip } from '../components/SatelliteMapStrip';

interface InquiryFormState {
  name: string;
  phone: string;
  orderType: string;
  guests: string;
  dateTime: string;
  notes: string;
}

const INITIAL_FORM: InquiryFormState = {
  name: '',
  phone: '',
  orderType: 'Bulk Takeaway / Group Order',
  guests: '15',
  dateTime: '',
  notes: '',
};

export const ContactPage: React.FC = () => {
  const { storeDetails, openEditor } = useStore();
  const [form, setForm] = useState<InquiryFormState>(INITIAL_FORM);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<InquiryFormState | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }
    setError('');
    setSubmitted({ ...form });
  };

  const whatsappDirectUrl = buildWhatsAppUrl(
    storeDetails.whatsappDigits,
    `Hi ${storeDetails.brandName} Dabolim! I have a question about visiting or ordering.`
  );

  const whatsappInquiryUrl = submitted
    ? buildWhatsAppUrl(
        storeDetails.whatsappDigits,
        `Bulk Order Inquiry for ${storeDetails.brandName} Dabolim:\nName: ${submitted.name}\nPhone: ${submitted.phone}\nType: ${submitted.orderType}\nApprox People: ${submitted.guests || 'Not specified'}\nPreferred Date/Time: ${submitted.dateTime || 'Flexible'}\nNotes: ${submitted.notes || 'None'}`
      )
    : whatsappDirectUrl;

  return (
    <div className="page-enter">
      {/* Header + Contact Details + Form */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p
                className="text-xs font-semibold"
                style={{ color: 'var(--accent-amber)' }}
              >
                Open 24x7 All Days · Dabolim, Goa
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-5xl">
                Contact &amp; Location
              </h1>
            </div>
            <button
              type="button"
              onClick={openEditor}
              className="btn-outline inline-flex h-10 items-center gap-2 self-start rounded-lg px-4 text-xs font-semibold sm:self-auto cursor-pointer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Edit Address &amp; Phone</span>
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Address & Direct Contact Actions */}
            <div className="space-y-6 lg:col-span-5">
              <div className="surface-card rounded-xl p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 text-xs font-semibold"
                    style={{ color: 'var(--accent-amber)' }}
                  >
                    <Clock className="h-4 w-4" />
                    <span>Open 24x7 · Dine-In &amp; Takeaway</span>
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  <div>
                    <h2 className="font-sans text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                      Street Address (Editable Placeholder)
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                      {storeDetails.streetAddress}
                      <br />
                      {storeDetails.areaLine}
                    </p>
                  </div>

                  <div>
                    <h2 className="font-sans text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                      Exact Coordinates
                    </h2>
                    <p
                      className="mt-1 inline-flex items-center gap-1.5 font-mono text-sm tabular-nums"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      <MapPin className="h-4 w-4" style={{ color: 'var(--accent-coral)' }} />
                      <span>{COORDINATES.label}</span>
                    </p>
                  </div>

                  <div>
                    <h2 className="font-sans text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                      Phone &amp; WhatsApp
                    </h2>
                    <p className="mt-1 text-sm tabular-nums" style={{ color: 'var(--text-primary)' }}>
                      {storeDetails.phoneDisplay}
                    </p>
                  </div>
                </div>

                <div className="hairline-t mt-6 flex flex-col gap-3 pt-5 sm:flex-row sm:flex-wrap">
                  <a
                    href={buildTelHref(storeDetails.phoneHref)}
                    className="btn-outline inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold whitespace-nowrap"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                <a
                  href={COORDINATES.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold"
                >
                  <Navigation className="h-4 w-4" style={{ color: 'var(--accent-amber)' }} />
                  <span>Get Directions on Google Maps</span>
                </a>
              </div>
            </div>

            {/* Bulk Order & Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="surface-card rounded-xl p-6 sm:p-8">
                <h2 className="text-2xl font-semibold tracking-tight">
                  Bulk Order &amp; Inquiry Form
                </h2>
                <p
                  className="mt-1.5 text-sm"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Planning airport crew meals, family gatherings, hostel boxes, or
                  late-night office snacks? Send us your details below.
                </p>

                {submitted ? (
                  <div className="surface-subtle mt-6 rounded-xl p-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-6 w-6 shrink-0"
                        style={{ color: 'var(--accent-amber)' }}
                      />
                      <div>
                        <h3 className="font-sans text-base font-semibold">
                          Inquiry ready for {submitted.name}
                        </h3>
                        <p
                          className="mt-1 text-sm leading-relaxed"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          Thank you! Your {submitted.orderType.toLowerCase()} request for{' '}
                          <span className="tabular-nums">{submitted.guests || 'your'}</span>{' '}
                          guests has been recorded here. Tap below to send it directly to
                          our 24x7 WhatsApp counter for the fastest response.
                        </p>
                        <div className="mt-5 flex flex-wrap items-center gap-3">
                          <a
                            href={whatsappInquiryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary inline-flex h-10 items-center gap-2 rounded-lg px-5 text-xs font-semibold"
                          >
                            <MessageCircle className="h-4 w-4" />
                            <span>Send via WhatsApp</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => {
                              setSubmitted(null);
                              setForm(INITIAL_FORM);
                            }}
                            className="btn-outline inline-flex h-10 items-center rounded-lg px-4 text-xs font-semibold cursor-pointer"
                          >
                            Submit Another Inquiry
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inq-name"
                          className="block text-xs font-medium mb-1.5"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          Full Name *
                        </label>
                        <input
                          id="inq-name"
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="e.g. Rohan Desai"
                          className="surface-subtle h-11 w-full rounded-lg px-3.5 text-sm"
                          style={{ color: 'var(--text-primary)' }}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="inq-phone"
                          className="block text-xs font-medium mb-1.5"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          Phone / WhatsApp Number *
                        </label>
                        <input
                          id="inq-phone"
                          type="tel"
                          required
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="surface-subtle h-11 w-full rounded-lg px-3.5 text-sm tabular-nums"
                          style={{ color: 'var(--text-primary)' }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="inq-type"
                          className="block text-xs font-medium mb-1.5"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          Order / Inquiry Type
                        </label>
                        <select
                          id="inq-type"
                          value={form.orderType}
                          onChange={(e) => setForm({ ...form, orderType: e.target.value })}
                          className="surface-subtle h-11 w-full rounded-lg px-3.5 text-sm"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          <option>Bulk Takeaway / Group Order</option>
                          <option>Airport Crew / Corporate Meal Boxes</option>
                          <option>Late-Night Party Snacks</option>
                          <option>Table Reservation / General Question</option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="inq-guests"
                          className="block text-xs font-medium mb-1.5"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          Approx. People
                        </label>
                        <input
                          id="inq-guests"
                          type="number"
                          min={1}
                          value={form.guests}
                          onChange={(e) => setForm({ ...form, guests: e.target.value })}
                          className="surface-subtle h-11 w-full rounded-lg px-3.5 text-sm tabular-nums"
                          style={{ color: 'var(--text-primary)' }}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inq-datetime"
                        className="block text-xs font-medium mb-1.5"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        Preferred Date &amp; Time
                      </label>
                      <input
                        id="inq-datetime"
                        type="datetime-local"
                        value={form.dateTime}
                        onChange={(e) => setForm({ ...form, dateTime: e.target.value })}
                        className="surface-subtle h-11 w-full rounded-lg px-3.5 text-sm"
                        style={{ color: 'var(--text-primary)' }}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inq-notes"
                        className="block text-xs font-medium mb-1.5"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        Items, Spice Level or Special Requests
                      </label>
                      <textarea
                        id="inq-notes"
                        rows={3}
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        placeholder="Tell us what dishes, veg/non-veg split, or packaging notes you need..."
                        className="surface-subtle w-full rounded-lg p-3.5 text-sm"
                        style={{ color: 'var(--text-primary)' }}
                      />
                    </div>

                    {error && (
                      <p
                        role="alert"
                        className="text-xs font-semibold"
                        style={{ color: 'var(--accent-coral)' }}
                      >
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="btn-primary inline-flex h-11 items-center justify-center gap-2 rounded-lg px-6 text-sm font-semibold cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      <span>Submit Bulk Order Inquiry</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Zoomed-In Satellite View Map */}
      <section
        className="hairline-t py-12 sm:py-16"
        style={{ backgroundColor: 'var(--bg-subtle)' }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SatelliteMapStrip variant="full" />
        </div>
      </section>
    </div>
  );
};
