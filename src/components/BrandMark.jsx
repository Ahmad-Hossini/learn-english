export default function BrandMark({ subtitle = 'Daily English practice' }) {
  return (
    <div className="brand">
      <div className="logo" aria-hidden="true">L</div>
      <div className="brand-copy">
        <b>Learn English</b>
        <small>{subtitle}</small>
      </div>
    </div>
  );
}
