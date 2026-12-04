// Leadsmith brand marks, the same as the marketing site: the anvil, the app tile and the wordmark
// (lowercase "leadsmith" in Space Grotesk Bold with the anvil as the dot of the i).
import { LOGO_ANVIL, LOGO_ANVIL_TRANSFORM, LOGO_VIEWBOX, LOGO_WORD } from './logoPaths.js';

export const Anvil = () => (
  <svg viewBox="0 0 100 62" fill="currentColor" aria-hidden="true"><path d={LOGO_ANVIL} /></svg>
);

export const LogoTile = () => <i className="logo-tile"><Anvil /></i>;

// Sized by font-size: the wordmark is 1em tall. Letters take the text colour, the anvil is --brand.
export const Wordmark = ({ className = '' }) => (
  <svg className={`wordmark ${className}`} viewBox={LOGO_VIEWBOX} role="img" aria-label="Leadsmith">
    <path d={LOGO_WORD} fill="currentColor" />
    <path d={LOGO_ANVIL} transform={LOGO_ANVIL_TRANSFORM} className="wm-anvil" />
  </svg>
);
