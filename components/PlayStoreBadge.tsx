/** Editorial print-styled Google Play Store badge matching the site's ink, forest and mustard tokens. */
export function PlayStoreBadge({
  href,
  appName,
  className,
}: {
  href: string;
  appName?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={appName ? `Get it on Google Play — ${appName}` : undefined}
      className={className ? `play-badge ${className}` : "play-badge"}
    >
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        fill="currentColor"
        aria-hidden="true"
        className="play-badge-icon"
      >
        <path d="M3 2.7 L12.3 12 L3 21.3 Z" />
        <path d="M4.5 2.8 L15.4 8.9 L13 11.3 Z" />
        <path d="M4.5 21.2 L15.4 15.1 L13 12.7 Z" />
        <path d="M13.7 12 L16.3 9.4 L20.6 11.78 Q21.3 12 20.6 12.22 L16.3 14.6 Z" />
      </svg>
      <span className="play-badge-text">
        <span className="play-badge-eyebrow">Get it on</span>
        <span className="play-badge-store">Google Play</span>
      </span>
    </a>
  );
}
