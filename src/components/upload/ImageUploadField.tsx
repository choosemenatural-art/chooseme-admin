'use client';

import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';

/*
 * Mirrors chooseme-frontend. Hero: full width at the image's own shape; on
 * desktop the height is capped at a 1920x900 shape, so taller art loses thin
 * top/bottom strips (never the sides). Collection cards are 3:4 with the name
 * at the bottom; the whole photo shows (object-contain), never cropped.
 */
const PRESETS = {
  heroDesktop: {
    label: 'Desktop banner',
    size: '1920 × 900 px',
    ratio: 'wide landscape, about 2.1 : 1',
    tip: 'Shown full width. At this shape nothing is trimmed; a taller image (e.g. 16 : 9) loses thin strips at the top and bottom on desktop, never the sides. Keep products in the middle.',
    minWidth: 1440,
    ratioOk: (r: number) => r >= 1.95 && r <= 2.6,
    ratioHint: 'On desktop, the top and bottom of this image will be trimmed a little. A 1920 × 900 image shows in full.',
    width: 'w-full',
    hero: true,
  },
  heroMobile: {
    label: 'Phone banner',
    size: '1080 × 1620 px',
    ratio: 'portrait, 2 : 3',
    tip: 'Optional. Phones now show the desktop banner (whole scene, no side clipping), so this image is not displayed on the storefront.',
    minWidth: 720,
    ratioOk: (r: number) => r >= 0.55 && r <= 0.85,
    ratioHint: 'This shape makes the phone banner unusually tall or short. A 1080 × 1620 image looks best.',
    width: 'w-[200px]',
    hero: true,
  },
  category: {
    label: 'Collection card photo',
    size: '1200 × 1600 px',
    ratio: 'portrait, 3 : 4',
    tip: 'Shown in full, never cropped. A 3 : 4 photo fills the card edge to edge; other shapes leave plain space around it.',
    minWidth: 800,
    ratioOk: (r: number) => r >= 0.7 && r <= 0.8,
    ratioHint: 'This photo is not 3 : 4, so the card will show plain space around it. A 1200 × 1600 image fills it.',
    width: 'w-[200px]',
    hero: false,
  },
} as const;

export type ImagePreset = keyof typeof PRESETS;

const MAX_MB = 2;
const ACCEPT = 'image/webp,image/jpeg,image/png';

interface Props {
  preset: ImagePreset;
  /** Newly picked file, if any. */
  file: File | null;
  /** Saved image URL (already absolute), if any. */
  savedUrl: string;
  /** Image the storefront shows when this one is missing (phone banner -> desktop banner). */
  fallbackUrl?: string;
  /** Hero: overlay text. Collection: the name shown under the card. */
  title?: string;
  description?: string;
  onFile: (file: File) => void;
}

export default function ImageUploadField({ preset, file, savedUrl, fallbackUrl, title = '', description = '', onFile }: Props) {
  const spec = PRESETS[preset];
  const [dims, setDims] = useState<{ w: number; h: number } | null>(null);

  // One object URL per picked file, released when the file changes.
  const fileUrl = useMemo(() => (file ? URL.createObjectURL(file) : ''), [file]);
  useEffect(() => () => { if (fileUrl) URL.revokeObjectURL(fileUrl); }, [fileUrl]);

  const ownUrl = fileUrl || savedUrl;
  const previewUrl = ownUrl || fallbackUrl || '';
  const usingFallback = !ownUrl && !!fallbackUrl;

  const warnings: string[] = [];
  if (dims && ownUrl) {
    if (!spec.ratioOk(dims.w / dims.h)) warnings.push(spec.ratioHint);
    if (dims.w < spec.minWidth) warnings.push(`Low resolution (${dims.w}px wide): it may look blurry. Aim for ${spec.size}.`);
  }

  return (
    <div>
      <label className="block text-[13px] font-bold text-ink-900 mb-2.5">{spec.label}</label>

      {/* Upload guidelines */}
      <div className="mb-3 rounded-xl bg-brand-50 ring-1 ring-inset ring-brand-100 p-3.5 text-[12.5px] leading-relaxed text-ink-700">
        <p className="font-semibold text-brand-800 mb-1">Image size guide</p>
        {spec.hero ? (
          <p><span className="text-ink-500">Recommended:</span> <strong className="text-ink-900">{spec.size}</strong></p>
        ) : (
          <ul className="space-y-0.5">
            <li><span className="text-ink-500">Recommended:</span> <strong className="text-ink-900">{spec.size}</strong> ({spec.ratio})</li>
            <li><span className="text-ink-500">Framing:</span> {spec.tip}</li>
            <li><span className="text-ink-500">Format:</span> WebP, JPG or PNG, max {MAX_MB} MB</li>
          </ul>
        )}
      </div>

      <input
        type="file"
        accept={ACCEPT}
        onChange={(e) => {
          const picked = e.target.files?.[0];
          if (!picked) return;
          if (!ACCEPT.split(',').includes(picked.type)) {
            toast.error('Please upload a WebP, JPG or PNG image');
            e.target.value = '';
            return;
          }
          if (picked.size > MAX_MB * 1024 * 1024) {
            toast.error(`Image is ${(picked.size / 1024 / 1024).toFixed(1)} MB. Please keep it under ${MAX_MB} MB.`);
            e.target.value = '';
            return;
          }
          setDims(null);
          onFile(picked);
        }}
        className="w-full text-[14px] file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-50 file:text-brand-700 hover:file:bg-brand-100 transition-colors cursor-pointer"
      />

      {previewUrl && (
        <div className="mt-4">
          <div className="flex items-baseline justify-between gap-2 mb-2">
            <p className="text-[12px] font-semibold text-ink-500">Preview (as on the storefront)</p>
            {dims && ownUrl && <p className="text-[11px] text-ink-400 tabular-nums">Your image: {dims.w} × {dims.h} px</p>}
          </div>

          <div className={spec.width}>
            {/* Natural aspect ratio, like the storefront: the whole image, nothing cropped */}
            <div className={`@container relative overflow-hidden border border-ink-200 shadow-sm ${spec.hero ? 'rounded-lg' : 'rounded-[1.5rem] aspect-[3/4] bg-parchment'}`}>
              {/* eslint-disable-next-line @next/next/no-img-element -- blob: URLs, can't use next/image */}
              <img
                src={previewUrl}
                alt=""
                onLoad={(e) => setDims({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })}
                className={spec.hero ? `block w-full h-auto object-cover ${preset === 'heroDesktop' ? 'max-h-[47cqw]' : ''}` : 'absolute inset-0 w-full h-full object-contain'}
              />
              {!spec.hero && (
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-center h-1/2 bg-gradient-to-t from-black/65 via-black/25 to-transparent px-3 pb-4 text-center">
                  <p className="font-serif text-white text-[18px] leading-tight [text-shadow:0_1px_8px_rgb(0_0_0/0.45)]">{title || 'Collection name'}</p>
                </div>
              )}
              {spec.hero && (title || description) && (
                <>
                  <div className="absolute inset-0 bg-gradient-to-b from-brand-950/10 via-brand-950/30 to-brand-950/55" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-[8%]">
                    {title && (
                      <p className={`font-serif uppercase text-white leading-tight tracking-[0.08em] [text-shadow:0_1px_8px_rgb(5_36_19/0.5)] ${preset === 'heroDesktop' ? 'text-[20px]' : 'text-[14px]'}`}>
                        {title}
                      </p>
                    )}
                    {description && (
                      <p className={`mt-1 text-white/95 leading-snug [text-shadow:0_1px_6px_rgb(5_36_19/0.5)] ${preset === 'heroDesktop' ? 'text-[11px]' : 'text-[9px]'}`}>
                        {description}
                      </p>
                    )}
                  </div>
                </>
              )}
            </div>
            {!spec.hero && (
              <p className="pt-3 text-center text-[10px] font-bold tracking-[0.2em] uppercase text-ink-600">{title || 'Collection name'}</p>
            )}
          </div>

          <p className="mt-1.5 text-[11px] text-ink-400">
            {usingFallback
              ? 'No phone photo yet: phones will show the desktop banner like this.'
              : 'Shown in full, never cropped, as on the storefront.'}
          </p>

          {warnings.length > 0 && (
            <ul className="mt-2 space-y-1">
              {warnings.map((w) => (
                <li key={w} className="text-[12px] text-amber-800 bg-amber-50 ring-1 ring-inset ring-amber-200 rounded-lg px-3 py-1.5">{w}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
