import Image from 'next/image';
import type { CSSProperties } from 'react';

type TeamPhotoProps = {
  name: string;
  photo?: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  className?: string;
  style?: CSSProperties;
};

function initials(name: string): string {
  const parts = name.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '';
  if (parts.length === 1) return (parts[0][0] ?? '').toUpperCase();
  // First + last so two "Juan Pablo …" names stay distinct on the initials tile.
  const first = parts[0][0] ?? '';
  const last = parts[parts.length - 1][0] ?? '';
  return `${first}${last}`.toUpperCase();
}

// Renders a team photo, or a same-size initials tile when the photo is missing
// so cards never show a broken image.
export default function TeamPhoto({
  name,
  photo,
  alt,
  width,
  height,
  sizes,
  className,
  style,
}: TeamPhotoProps) {
  if (photo) {
    return (
      <Image
        src={photo}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        className={className}
        style={style}
      />
    );
  }

  const fallbackClass = ['team-photo-fallback', className].filter(Boolean).join(' ');
  return (
    <div
      className={fallbackClass}
      style={style}
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
    >
      {initials(name)}
    </div>
  );
}
