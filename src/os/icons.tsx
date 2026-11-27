// Pixel-style icons, drawn from reference/retro-prototype.html.
// Decorative: every icon sits next to a visible label, so they are aria-hidden.

type IconProps = { className?: string };

export function ComputerIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <rect x="5" y="6" width="30" height="21" fill="#ddd" stroke="#222" />
      <rect x="8" y="9" width="24" height="15" fill="#2a9479" />
      <path d="M11 12h10M11 15h6" stroke="#fff" strokeWidth="2" />
      <rect x="12" y="29" width="16" height="4" fill="#bbb" stroke="#222" />
    </svg>
  );
}

export function StartLogo({ className }: IconProps) {
  return (
    <svg viewBox="0 0 18 18" className={className} aria-hidden="true" focusable="false">
      <rect x="1" y="1" width="7" height="7" fill="var(--logo-red)" />
      <rect x="10" y="1" width="7" height="7" fill="var(--logo-green)" />
      <rect x="1" y="10" width="7" height="7" fill="var(--logo-yellow)" />
      <rect x="10" y="10" width="7" height="7" fill="var(--logo-blue)" />
    </svg>
  );
}
