export default function SpotsBadge({ spots }) {
  if (spots === 0) return <span className="badge badge--full">Full</span>;
  if (spots <= 5) return <span className="badge badge--low">{spots} spots left</span>;
  return <span className="badge">{spots} spots</span>;
}
