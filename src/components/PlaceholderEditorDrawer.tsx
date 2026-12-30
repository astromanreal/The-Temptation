import React, { useEffect, useState } from 'react';
import { RotateCcw, Upload, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { MENU_CATEGORIES } from '../data/storeData';

export const PlaceholderEditorDrawer: React.FC = () => {
  const {
    isEditorOpen,
    closeEditor,
    storeDetails,
    updateStoreDetails,
    menuItems,
    updateMenuPrice,
    resetAllDefaults,
  } = useStore();

  const [tab, setTab] = useState<'details' | 'prices'>('details');

  useEffect(() => {
    if (!isEditorOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeEditor();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isEditorOpen, closeEditor]);

  if (!isEditorOpen) return null;

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateStoreDetails({ ownerPhotoUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="placeholder-editor-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close editor"
        onClick={closeEditor}
        className="absolute inset-0 bg-black/60 backdrop-blur-[2px] cursor-pointer"
      />

      {/* Drawer Panel */}
      <div
        className="relative z-10 flex h-full w-full max-w-lg flex-col shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-canvas)',
          borderLeft: '1px solid var(--border-hairline)',
        }}
      >
        <div className="hairline-b flex items-center justify-between px-6 py-4">
          <div>
            <h2
              id="placeholder-editor-title"
              className="font-display text-xl font-semibold"
            >
              Edit Store Placeholders
            </h2>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Changes save immediately in this browser.
            </p>
          </div>
          <button
            type="button"
            onClick={closeEditor}
            aria-label="Close placeholder editor"
            className="btn-outline inline-flex h-10 w-10 items-center justify-center rounded-lg cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="hairline-b flex gap-2 px-6 py-3">
          <button
            type="button"
            onClick={() => setTab('details')}
            className={`h-9 rounded-lg px-4 text-xs font-semibold transition-colors cursor-pointer ${
              tab === 'details' ? 'btn-primary' : 'btn-outline'
            }`}
          >
            Shop & Owner Details
          </button>
          <button
            type="button"
            onClick={() => setTab('prices')}
            className={`h-9 rounded-lg px-4 text-xs font-semibold transition-colors cursor-pointer ${
              tab === 'prices' ? 'btn-primary' : 'btn-outline'
            }`}
          >
            Menu Prices (₹)
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {tab === 'details' ? (
            <div className="space-y-4">
              <Field
                label="Exact Street Address"
                value={storeDetails.streetAddress}
                onChange={(v) => updateStoreDetails({ streetAddress: v })}
              />
              <Field
                label="Area & Pincode Line"
                value={storeDetails.areaLine}
                onChange={(v) => updateStoreDetails({ areaLine: v })}
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field
                  label="Display Phone Number"
                  value={storeDetails.phoneDisplay}
                  onChange={(v) =>
                    updateStoreDetails({
                      phoneDisplay: v,
                      phoneHref: v.replace(/[^\d+]/g, ''),
                    })
                  }
                />
                <Field
                  label="WhatsApp Number (with country code)"
                  value={storeDetails.whatsappDigits}
                  onChange={(v) => updateStoreDetails({ whatsappDigits: v })}
                  placeholder="919876543210"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field
                  label="Google Rating (out of 5)"
                  value={storeDetails.googleRating}
                  onChange={(v) => updateStoreDetails({ googleRating: v })}
                />
                <Field
                  label="Google Review Count"
                  value={storeDetails.reviewCount}
                  onChange={(v) => updateStoreDetails({ reviewCount: v })}
                />
              </div>

              <div className="hairline-t pt-4">
                <h3 className="text-sm font-semibold mb-3">Owner Details</h3>
                <div className="space-y-4">
                  <Field
                    label="Owner Full Name"
                    value={storeDetails.ownerName}
                    onChange={(v) => updateStoreDetails({ ownerName: v })}
                  />
                  <Field
                    label="Owner Title / Role"
                    value={storeDetails.ownerTitle}
                    onChange={(v) => updateStoreDetails({ ownerTitle: v })}
                  />
                  <div>
                    <label
                      className="block text-xs font-medium mb-1.5"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      Owner Welcome Quote
                    </label>
                    <textarea
                      rows={3}
                      value={storeDetails.ownerQuote}
                      onChange={(e) => updateStoreDetails({ ownerQuote: e.target.value })}
                      className="w-full rounded-lg px-3 py-2 text-sm surface-subtle focus:outline-none"
                      style={{ color: 'var(--text-primary)' }}
                    />
                  </div>
                  <div>
                    <label
                      className="block text-xs font-medium mb-1.5"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      Owner Story Paragraph
                    </label>
                    <textarea
                      rows={3}
                      value={storeDetails.ownerStory}
                      onChange={(e) => updateStoreDetails({ ownerStory: e.target.value })}
                      className="w-full rounded-lg px-3 py-2 text-sm surface-subtle focus:outline-none"
                      style={{ color: 'var(--text-primary)' }}
                    />
                  </div>
                  <div>
                    <label
                      className="block text-xs font-medium mb-1.5"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      Owner Photo (optional preview upload)
                    </label>
                    <div className="flex flex-wrap items-center gap-3">
                      <label className="btn-outline inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg px-4 text-xs font-semibold">
                        <Upload className="h-3.5 w-3.5" />
                        <span>Upload Photo</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={handlePhotoUpload}
                        />
                      </label>
                      {storeDetails.ownerPhotoUrl && (
                        <button
                          type="button"
                          onClick={() => updateStoreDetails({ ownerPhotoUrl: '' })}
                          className="text-xs underline underline-offset-4 cursor-pointer"
                          style={{ color: 'var(--accent-coral)' }}
                        >
                          Reset to placeholder
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {MENU_CATEGORIES.map((category) => {
                const items = menuItems.filter((item) => item.category === category);
                return (
                  <div key={category}>
                    <h3
                      className="text-xs font-semibold mb-2.5"
                      style={{ color: 'var(--accent-amber)' }}
                    >
                      {category}
                    </h3>
                    <div className="space-y-2">
                      {items.map((item) => (
                        <div
                          key={item.id}
                          className="surface-card flex items-center justify-between gap-3 rounded-lg px-3 py-2.5"
                        >
                          <span className="text-sm leading-snug">{item.name}</span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                              ₹
                            </span>
                            <input
                              type="number"
                              min={0}
                              step={5}
                              aria-label={`Price for ${item.name} in rupees`}
                              value={item.price}
                              onChange={(e) =>
                                updateMenuPrice(item.id, Number(e.target.value))
                              }
                              className="w-20 rounded-md px-2 py-1 text-right font-mono text-sm tabular-nums surface-subtle"
                              style={{ color: 'var(--text-primary)' }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="hairline-t flex items-center justify-between gap-3 px-6 py-4">
          <button
            type="button"
            onClick={resetAllDefaults}
            className="inline-flex h-10 items-center gap-1.5 text-xs font-medium underline underline-offset-4 hover:opacity-80 cursor-pointer"
            style={{ color: 'var(--text-secondary)' }}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset defaults</span>
          </button>
          <button
            type="button"
            onClick={closeEditor}
            className="btn-primary inline-flex h-10 items-center rounded-lg px-5 text-xs font-semibold cursor-pointer"
          >
            Done Editing
          </button>
        </div>
      </div>
    </div>
  );
};

interface FieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const Field: React.FC<FieldProps> = ({ label, value, onChange, placeholder }) => (
  <div>
    <label
      className="block text-xs font-medium mb-1.5"
      style={{ color: 'var(--text-secondary)' }}
    >
      {label}
    </label>
    <input
      type="text"
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="w-full h-10 rounded-lg px-3 text-sm surface-subtle"
      style={{ color: 'var(--text-primary)' }}
    />
  </div>
);
