import React from 'react';
import { Camera, Upload } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface OwnerPhotoFrameProps {
  className?: string;
}

export const OwnerPhotoFrame: React.FC<OwnerPhotoFrameProps> = ({ className = '' }) => {
  const { storeDetails, updateStoreDetails, openEditor } = useStore();

  const handleQuickUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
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

  if (storeDetails.ownerPhotoUrl) {
    return (
      <div className={`relative overflow-hidden rounded-xl surface-subtle ${className}`}>
        <img
          src={storeDetails.ownerPhotoUrl}
          alt={storeDetails.ownerName}
          className="h-full w-full object-cover object-top"
        />
        <button
          type="button"
          onClick={openEditor}
          className="absolute bottom-3 right-3 inline-flex h-9 items-center gap-1.5 rounded-lg bg-black/70 px-3 text-xs font-medium text-white backdrop-blur-sm transition-opacity hover:bg-black/85 cursor-pointer"
        >
          <Camera className="h-3.5 w-3.5" />
          <span>Update Photo</span>
        </button>
      </div>
    );
  }

  return (
    <div
      className={`surface-subtle relative flex flex-col items-center justify-center rounded-xl p-8 text-center ${className}`}
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 25%, var(--accent-amber-soft), transparent 65%)',
      }}
    >
      <div
        className="flex h-20 w-20 items-center justify-center rounded-full"
        style={{
          border: '1px dashed var(--accent-amber)',
          color: 'var(--accent-amber)',
        }}
      >
        <Camera className="h-7 w-7" />
      </div>
      <p
        className="mt-4 font-display text-lg font-semibold"
        style={{ color: 'var(--text-primary)' }}
      >
        Owner Photo Placeholder
      </p>
      <p
        className="mt-1 max-w-[240px] text-xs leading-relaxed"
        style={{ color: 'var(--text-secondary)' }}
      >
        Replace this frame with a portrait of the founder or kitchen team anytime.
      </p>
      <label className="btn-outline mt-5 inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg px-4 text-xs font-semibold">
        <Upload className="h-3.5 w-3.5" />
        <span>Add Portrait</span>
        <input
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={handleQuickUpload}
        />
      </label>
    </div>
  );
};
