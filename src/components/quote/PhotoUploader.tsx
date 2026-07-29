"use client";

import { useRef, useState } from "react";
import { Camera, ImagePlus, X } from "lucide-react";
import { BUSINESS } from "@/lib/data/business";

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_FILE_SIZE_MB = 8;
const MAX_FILES = 10;

export type UploadedPhoto = {
  file: File;
  previewUrl: string;
};

type Props = {
  photos: UploadedPhoto[];
  onChange: (photos: UploadedPhoto[]) => void;
};

export default function PhotoUploader({ photos, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function addFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    setError(null);

    const incoming = Array.from(fileList);
    const accepted: UploadedPhoto[] = [];

    for (const file of incoming) {
      if (!ACCEPTED_TYPES.includes(file.type)) {
        setError("Only JPG, PNG and WEBP photos are supported.");
        continue;
      }
      if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
        setError(`Each photo must be under ${MAX_FILE_SIZE_MB}MB.`);
        continue;
      }
      accepted.push({ file, previewUrl: URL.createObjectURL(file) });
    }

    const combined = [...photos, ...accepted];
    if (combined.length > MAX_FILES) {
      setError(`You can upload up to ${MAX_FILES} photos.`);
    }
    onChange(combined.slice(0, MAX_FILES));
  }

  function removePhoto(index: number) {
    const target = photos[index];
    if (target) URL.revokeObjectURL(target.previewUrl);
    onChange(photos.filter((_, i) => i !== index));
  }

  return (
    <div>
      <p className="font-display text-lg font-bold text-ink">
        Want the most accurate quote? Send us photos.
      </p>
      <p className="mt-1 text-sm text-ink/60">
        Photos help us understand the amount of junk and give you a more accurate quote before we
        arrive.
      </p>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          addFiles(e.dataTransfer.files);
        }}
        className={`focus-ring mt-4 flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-colors ${
          isDragging ? "border-accent bg-accent-soft/40" : "border-ink/20 bg-paper-dim/60"
        }`}
      >
        <ImagePlus className="h-8 w-8 text-ink/40" aria-hidden />
        <p className="text-sm text-ink/60">Drag &amp; drop photos here</p>
        <div className="flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="focus-ring rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-paper"
          >
            Upload Photos
          </button>
          <button
            type="button"
            onClick={() => cameraInputRef.current?.click()}
            className="focus-ring inline-flex items-center gap-1.5 rounded-full border-2 border-ink/15 px-5 py-2.5 text-sm font-bold text-ink sm:hidden"
          >
            <Camera className="h-4 w-4" aria-hidden /> Take Photo
          </button>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED_TYPES.join(",")}
          multiple
          onChange={(e) => addFiles(e.target.files)}
          className="hidden"
        />
        <input
          ref={cameraInputRef}
          type="file"
          accept={ACCEPTED_TYPES.join(",")}
          capture="environment"
          onChange={(e) => addFiles(e.target.files)}
          className="hidden"
        />
      </div>

      {error && <p className="mt-2 text-sm font-semibold text-error">{error}</p>}

      {photos.length > 0 && (
        <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
          {photos.map((photo, index) => (
            <div key={photo.previewUrl} className="relative aspect-square overflow-hidden rounded-xl border border-ink/10">
              {/* eslint-disable-next-line @next/next/no-img-element -- local blob: preview URLs, not next/image-compatible */}
              <img src={photo.previewUrl} alt={`Upload preview ${index + 1}`} className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => removePhoto(index)}
                aria-label={`Remove photo ${index + 1}`}
                className="focus-ring absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-ink/80 text-paper"
              >
                <X className="h-3.5 w-3.5" aria-hidden />
              </button>
            </div>
          ))}
        </div>
      )}

      <p className="mt-4 text-sm text-ink/60">
        Or text your photos directly to{" "}
        <a href={BUSINESS.smsHref} className="focus-ring font-semibold text-accent-dark underline">
          {BUSINESS.phoneDisplay}
        </a>
      </p>
    </div>
  );
}
