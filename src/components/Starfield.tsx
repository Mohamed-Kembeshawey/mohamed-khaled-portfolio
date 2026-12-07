export function Starfield() {
  return (
    <div className="starfield pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="hex-field" />
      <div className="stars stars-a" />
      <div className="stars stars-b" />
      <div className="stars stars-c" />
      <div className="nebula" />
    </div>
  );
}
