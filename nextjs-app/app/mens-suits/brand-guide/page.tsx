import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "The Woods Brand Guide",
  description: "Internal brand guide for The Woods at Bridal Aisle. Not linked from the public site.",
  robots: { index: false, follow: false },
};

const COLORS = [
  { name: 'Forest', hex: '#24362C', use: 'Page background, header, buttons' },
  { name: 'Bone', hex: '#F1EADF', use: 'Wordmark, text on dark' },
  { name: 'Brass', hex: '#A99A6F', use: "Men's Suits line, rules, labels" },
  { name: 'Walnut', hex: '#57402F', use: 'Rent section' },
];

const MULTI = [
  { name: 'Dark backgrounds', detail: 'Bone and brass', key: 'bone-brass', well: 'dark' },
  { name: 'Light backgrounds', detail: 'Forest and walnut', key: 'forest-walnut', well: 'light' },
];

const SOLID = [
  { name: 'Bone', hex: '#F1EADF', key: 'bone', well: 'dark' },
  { name: 'Brass', hex: '#A99A6F', key: 'brass', well: 'dark' },
  { name: 'Forest', hex: '#24362C', key: 'forest', well: 'light' },
  { name: 'Walnut', hex: '#57402F', key: 'walnut', well: 'light' },
];

// The stacked lockup kept its original file names.
const STACKED_SVG: Record<string, string> = {
  'bone-brass': 'the-woods-logo-on-dark',
  'forest-walnut': 'the-woods-logo-on-light',
  bone: 'the-woods-logo-solid-bone',
  brass: 'the-woods-logo-solid-brass',
  forest: 'the-woods-logo-solid-forest',
  walnut: 'the-woods-logo-solid-walnut',
};

type Mark = 'stacked' | 'horizontal' | 'icon';

const SIZES: Record<Mark, [number, number]> = {
  stacked: [2528, 1964],
  horizontal: [3674, 1085],
  icon: [1281, 1085],
};

function files(mark: Mark, key: string) {
  if (mark === 'stacked') {
    return {
      svg: `/mens-suits/logo/${STACKED_SVG[key]}.svg?v=title`,
      png: `/mens-suits/logo/png/${key}.png?v=title`,
    };
  }
  return {
    svg: `/mens-suits/logo/${mark}/the-woods-${mark}-${key}.svg?v=title`,
    png: `/mens-suits/logo/${mark}/png/${key}.png?v=title`,
  };
}

function LogoFile({
  mark,
  name,
  detail,
  fileKey,
  well,
}: {
  mark: Mark;
  name: string;
  detail: string;
  fileKey: string;
  well: string;
}) {
  const { svg, png } = files(mark, fileKey);
  const [width, height] = SIZES[mark];
  return (
    <figure>
      <div className={`woods-guide-download-preview woods-guide-download-${well}`}>
        <img src={svg} alt={`${name} Woods ${mark} logo`} width={width} height={height} />
      </div>
      <figcaption>
        {name}
        <span>{detail}</span>
      </figcaption>
      <div className="woods-guide-download-links">
        <a href={svg} download>SVG</a>
        <a href={png} download>PNG</a>
      </div>
    </figure>
  );
}

function DownloadAll({ zip }: { zip: string }) {
  return (
    <div className="woods-guide-download-links woods-guide-download-all">
      <a href={`/mens-suits/logo/${zip}-svg.zip`} download>Download all SVG</a>
      <a href={`/mens-suits/logo/${zip}-png.zip`} download>Download all PNG</a>
    </div>
  );
}

function MultiAndSolid({ mark }: { mark: Mark }) {
  return (
    <>
      <h3 className="woods-guide-download-heading">Multi-color</h3>
      <div className="woods-guide-downloads">
        {MULTI.map((logo) => (
          <LogoFile key={logo.key} mark={mark} fileKey={logo.key} name={logo.name} detail={logo.detail} well={logo.well} />
        ))}
      </div>

      <h3 className="woods-guide-download-heading">Solid</h3>
      <div className="woods-guide-downloads">
        {SOLID.map((logo) => (
          <LogoFile key={logo.key} mark={mark} fileKey={logo.key} name={logo.name} detail={logo.hex} well={logo.well} />
        ))}
      </div>
    </>
  );
}

export default function WoodsBrandGuidePage() {
  return (
    <main className="woods-guide">
      <div className="woods-guide-inner">
        <h1>The Woods brand guide</h1>

        <section>
          <h2>Lockup</h2>
          <p>
            Trees, then The Woods, then Men&apos;s Suits, then by Bridal Aisle. Header, footer, and the phone menu use the multi-color mark on dark. Files are transparent.
          </p>
          <DownloadAll zip="the-woods-logos" />
          <MultiAndSolid mark="stacked" />
        </section>

        <section>
          <h2>Horizontal</h2>
          <p>
            Trees on the left, the words on the right. For wide, short spaces: email signatures, web headers, social banners, and signage. Same colors as the lockup.
          </p>
          <DownloadAll zip="the-woods-horizontal" />
          <MultiAndSolid mark="horizontal" />
        </section>

        <section>
          <h2>Icon</h2>
          <p>
            The trees on their own. For profile pictures, favicons, stickers, tags, and embroidery, where the name already appears nearby or there is no room for it. One ink only.
          </p>
          <DownloadAll zip="the-woods-icon" />
          <h3 className="woods-guide-download-heading">Solid</h3>
          <div className="woods-guide-downloads woods-guide-downloads-icon">
            {SOLID.map((logo) => (
              <LogoFile key={logo.key} mark="icon" fileKey={logo.key} name={logo.name} detail={logo.hex} well={logo.well} />
            ))}
          </div>
        </section>

        <section>
          <h2>Color</h2>
          <ul className="woods-guide-swatches">
            {COLORS.map((color) => (
              <li key={color.hex}>
                <span className="woods-guide-chip" style={{ background: color.hex }} />
                <span className="woods-guide-swatch-name">{color.name}</span>
                <span className="woods-guide-hex">{color.hex}</span>
                <span className="woods-guide-use">{color.use}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
