// Intrinsic sizes of the images in static/, so <img> reserves its box before it loads.
// Regenerate after adding or replacing an image.
export const imageSizes: Record<string, [number, number]> = {
  "/anahita_landing_desktop.webp": [1440, 1000],
  "/anahita_landing_mobile.webp": [780, 1688],
  "/aundohotline_landing_desktop.webp": [1440, 1000],
  "/aundohotline_landing_mobile.webp": [780, 1688],
  "/birdy_lanes.webp": [405, 720],
  "/birdy_shop.webp": [405, 720],
  "/curved_1_artwerk_poster.webp": [1600, 1200],
  "/curved_2_artwerk_poster.webp": [1600, 1200],
  "/curved_3_artwerk_poster.webp": [1600, 1200],
  "/dottie_gameplay.webp": [405, 720],
  "/dottie_skins.webp": [405, 720],
  "/drops_bean.webp": [405, 900],
  "/drops_library.webp": [405, 900],
  "/iphone_artwerk_landing.webp": [1323, 1600],
  "/iphone_kirchmaier_landing_1.webp": [1600, 1067],
  "/iphone_kirchmaier_landing_2.webp": [1600, 1067],
  "/lab_birdy.webp": [320, 320],
  "/lab_dottie.webp": [320, 320],
  "/lab_drops.webp": [320, 320],
  "/lab_mephi.webp": [320, 320],
  "/lab_mininetworks.webp": [320, 320],
  "/lab_pocketpi.webp": [320, 320],
  "/lab_trailscape.webp": [320, 320],
  "/macbook_artwerk_landing_light.webp": [1600, 1120],
  "/macbook_kirchmaier_landing_1.webp": [1600, 1200],
  "/macbook_kirchmaier_landing_2.webp": [1600, 1400],
  "/macbook_kirchmaier_landing_3.webp": [1600, 1067],
  "/me.webp": [769, 1024],
  "/me_coast.webp": [1200, 1500],
  "/me_square.webp": [1100, 1100],
  "/mephi_title.webp": [1280, 720],
  "/mephi_trap.webp": [1280, 720],
  "/mininetworks_town.webp": [405, 720],
  "/mininetworks_wireless.webp": [405, 720],
  "/noah_founders.webp": [1600, 1081],
  "/noah_landing_desktop.webp": [1440, 1000],
  "/noah_landing_mobile.webp": [780, 1688],
  "/og-image.jpg": [1200, 630],
  "/pocketpi_chat.webp": [540, 1200],
  "/pocketpi_sessions.webp": [540, 1200],
  "/trailscape_history.webp": [405, 720],
  "/trailscape_today.webp": [405, 720],
};

/** Widths of the smaller copies in static/img/<width>/, written by scripts/images.mjs. */
export const variantWidths = (width: number) => [480, 800, 1200].filter((w) => w <= width * 0.85);

/** Responsive sources for an image: the smaller copies plus the original. */
export function srcSetOf(src: string): string | undefined {
  const size = imageSizes[src];
  const widths = size ? variantWidths(size[0]) : [];
  return widths.length ? [...widths.map((w) => `/img/${w}${src} ${w}w`), `${src} ${size[0]}w`].join(", ") : undefined;
}

/** How much wider than its box an object-cover image is drawn, for the sizes attribute. */
export function coverScale(src: string, boxRatio: number) {
  const size = imageSizes[src];
  return size ? Math.max(1, size[0] / size[1] / boxRatio) : 1;
}

export function sizeOf(src: string): { width?: number; height?: number } {
  const size = imageSizes[src];
  return size ? { width: size[0], height: size[1] } : {};
}
