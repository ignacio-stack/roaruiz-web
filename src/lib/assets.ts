const site = import.meta.glob<{ default: ImageMetadata }>('../assets/site/*.{jpg,jpeg,png,webp}', { eager: true });

/** Imágenes de `src/assets/site/` indexadas por nombre de archivo. */
export const siteImages: Record<string, ImageMetadata> = Object.fromEntries(
  Object.entries(site).map(([path, mod]) => [path.split('/').pop()!, mod.default]),
);

/** Iconos de las áreas de práctica. */
export const areaIcons = siteImages;
