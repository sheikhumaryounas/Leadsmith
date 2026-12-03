// Leadsmith brand marks: the anvil, the app tile and the wordmark (anvil as the dot on the i).
const ANVIL = 'M4 6.5h12c1.5 0 3 .5 4 1V9c-1.5.6-3 1-4.5 1.5L13.5 12v2l3 1.5 1 1.5h-11l1-1.5 3-1.5v-2l-2-1.5C6.5 10 5 9.6 4 9.2z';

export const Anvil = ({ crop = false }) => (
  <svg viewBox={crop ? '4 6.5 16 10.5' : '0 0 24 24'} fill="currentColor" aria-hidden="true"><path d={ANVIL} /></svg>
);

export const LogoTile = () => <i className="logo-tile"><Anvil /></i>;

export const Wordmark = ({ className = '' }) => (
  <span className={`wordmark ${className}`} role="img" aria-label="Leadsmith">
    <span aria-hidden="true">leadsm<span className="wm-i">ı<Anvil crop /></span>th</span>
  </span>
);
