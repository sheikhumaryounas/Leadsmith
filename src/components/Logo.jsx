export const LogoTile = () => (
  <i className="logo-tile" aria-label="Leadsmith">
    <img src="/welding-logo.png" alt="" />
  </i>
);

export const Anvil = LogoTile;

export const Wordmark = ({ className = '' }) => (
  <img className={`wordmark ${className}`} src="/welding-logo.png" alt="Leadsmith" />
);
