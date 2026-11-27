import type { Metadata } from "next";
import { profile } from "@/content/content";
import styles from "./styleguide.module.css";

// Temporary page for checking tokens and bevels against reference/retro-prototype.html.
// Static only: nothing here moves or opens.

export const metadata: Metadata = {
  title: "Styleguide · AymanOS",
  robots: { index: false, follow: false },
};

const swatches = [
  "--desk",
  "--chrome",
  "--title1",
  "--title2",
  "--title2-text",
  "--accent",
  "--lo",
  "--dk",
  "--muted",
  "--term-bg",
  "--term-ink",
  "--logo-yellow",
  "--logo-blue",
];

const pixelSizes = [16, 24, 32, 48];

function PcIcon() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <rect x="5" y="6" width="30" height="21" fill="#ddd" stroke="#222" />
      <rect x="8" y="9" width="24" height="15" fill="#2a9479" />
      <path d="M11 12h10M11 15h6" stroke="#fff" strokeWidth="2" />
      <rect x="12" y="29" width="16" height="4" fill="#bbb" stroke="#222" />
    </svg>
  );
}

function StartLogo() {
  return (
    <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
      <rect x="1" y="1" width="7" height="7" fill="var(--logo-red)" />
      <rect x="10" y="1" width="7" height="7" fill="var(--logo-green)" />
      <rect x="1" y="10" width="7" height="7" fill="var(--logo-yellow)" />
      <rect x="10" y="10" width="7" height="7" fill="var(--logo-blue)" />
    </svg>
  );
}

function TitleBar({ title }: { title: string }) {
  return (
    <div className={styles.titlebar}>
      <PcIcon />
      <span className={styles.title}>{title}</span>
      <button type="button" className={`bevel-raised ${styles.titleBtn}`} aria-label="Minimize">
        _
      </button>
      <button type="button" className={`bevel-raised ${styles.titleBtn}`} aria-label="Maximize">
        □
      </button>
      <button type="button" className={`bevel-raised ${styles.titleBtn}`} aria-label="Close">
        ✕
      </button>
    </div>
  );
}

export default function StyleguidePage() {
  return (
    <main className={`desktop-bg ${styles.page}`}>
      <div className={`pixel ${styles.mark}`} aria-hidden="true">
        <b>{profile.name}</b>
        <span>
          {profile.company.title}, {profile.company.name}
        </span>
      </div>

      <div className={styles.stage}>
        <section className={`bevel-raised ${styles.win}`} aria-label="Active window sample">
          <TitleBar title={`Welcome — ${profile.name}`} />
          <div className={`selectable ${styles.body}`}>
            <h2>Raised window, active title bar</h2>
            <div className={`bevel-sunken ${styles.field}`}>Sunken field (white)</div>
            <div className={styles.row}>
              <button type="button" className="bevel-raised btn is-primary">
                Primary
              </button>
              <button type="button" className="bevel-raised btn">
                Normal
              </button>
              <button type="button" className="bevel-raised btn is-pressed">
                Pressed
              </button>
              <button type="button" className="bevel-raised btn is-on" aria-pressed="true">
                On
              </button>
            </div>
            <div className={`bevel-sunken ${styles.term}`}>
              <span className={styles.prompt}>ayman@os:~$</span> whoami
              <br />
              {profile.name}
            </div>
            <p className={styles.tip}>Muted tip text (--muted, AA on chrome)</p>
          </div>
          <div className={styles.statusbar}>
            <div className="bevel-sunken is-chrome">2 object(s)</div>
            <div className={`bevel-sunken is-chrome ${styles.grow}`}>Sunken on chrome</div>
          </div>
        </section>

        <section
          className={`bevel-raised ${styles.win} ${styles.inactive}`}
          aria-label="Inactive window sample"
        >
          <TitleBar title="Inactive window" />
          <div className={styles.body}>
            <h2>Pixel font sizes</h2>
            <div className={styles.pixelRow}>
              {pixelSizes.map((size) => (
                <span key={size} className="pixel" style={{ fontSize: `var(--pixel-${size})` }}>
                  {size}px
                </span>
              ))}
            </div>
            <h2 className={styles.sectionGap}>Tokens</h2>
            <div className={styles.swatches}>
              {swatches.map((name) => (
                <div key={name} className={`bevel-sunken ${styles.swatch}`}>
                  <i style={{ background: `var(${name})` }} />
                  {name}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <div className={styles.bottomPad} />

      <div className={`bevel-raised ${styles.taskbar}`}>
        <button type="button" className={`bevel-raised btn ${styles.start}`}>
          <StartLogo />
          Start
        </button>
        <button type="button" className={`bevel-raised btn is-on ${styles.task}`}>
          Ayman.exe
        </button>
        <span className={styles.spacer} />
        <button type="button" className={`bevel-raised btn ${styles.findBtn}`}>
          Find
        </button>
        <div className={`bevel-sunken is-chrome ${styles.tray}`}>
          <span className={styles.dot} />
          12:00
        </div>
      </div>
    </main>
  );
}
