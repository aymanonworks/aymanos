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

export function FolderIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <path d="M3 9h13l3 3h18v21H3z" fill="#e8b93a" stroke="#6b4e00" />
      <path d="M3 15h34v18H3z" fill="#f6d365" stroke="#6b4e00" />
    </svg>
  );
}

export function NotepadIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <path d="M8 3h18l7 7v27H8z" fill="#fff" stroke="#222" />
      <path d="M26 3v7h7" fill="#ddd" stroke="#222" />
      <path d="M12 15h16M12 19h16M12 23h16M12 27h10" stroke="#555" />
    </svg>
  );
}

export function LogIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <rect x="4" y="7" width="32" height="26" fill="#fff" stroke="#222" />
      <rect x="4" y="7" width="32" height="6" fill="#0d4a3d" />
      <path d="M9 18h6M9 23h6M9 28h6M18 18h13M18 23h13M18 28h9" stroke="#555" strokeWidth="2" />
    </svg>
  );
}

export function SkillsIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <rect x="5" y="5" width="13" height="13" fill="#ff6b4a" stroke="#222" />
      <rect x="22" y="5" width="13" height="13" fill="#2a9479" stroke="#222" />
      <rect x="5" y="22" width="13" height="13" fill="#f2c94c" stroke="#222" />
      <rect x="22" y="22" width="13" height="13" fill="#3b82c4" stroke="#222" />
    </svg>
  );
}

export function BinIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <path d="M10 11h20l-2 24H12z" fill="#cfd8dc" stroke="#222" />
      <rect x="8" y="7" width="24" height="4" fill="#b0bec5" stroke="#222" />
      <path d="M16 15v16M20 15v16M24 15v16" stroke="#78909c" />
    </svg>
  );
}

/** Rolled diploma with a ribbon and seal. */
export function DiplomaIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <rect x="4" y="9" width="30" height="20" fill="#fdf6e3" stroke="#222" />
      <rect x="2" y="7" width="4" height="24" rx="2" fill="#e8d9a8" stroke="#222" />
      <rect x="32" y="7" width="4" height="24" rx="2" fill="#e8d9a8" stroke="#222" />
      <path d="M10 14h16M10 18h12" stroke="#555" strokeWidth="2" />
      <path d="M24 26l-2 10 4-3 4 3-2-10z" fill="#c0392b" stroke="#222" />
      <circle cx="26" cy="24" r="4.5" fill="#f2c94c" stroke="#222" />
    </svg>
  );
}

/** Document icon tinted with a project's colour. */
export function makeFileIcon(color: string) {
  function FileIcon({ className }: IconProps) {
    return (
      <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
        <path d="M8 3h18l7 7v27H8z" fill="#fff" stroke="#222" />
        <rect x="12" y="14" width="17" height="13" fill={color} />
      </svg>
    );
  }
  return FileIcon;
}
