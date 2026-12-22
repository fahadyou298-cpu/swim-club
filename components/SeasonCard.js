import Link from "next/link";
import SpotsBadge from "./SpotsBadge";

// One card per season. Change this file once and every season card changes.
export default function SeasonCard({ season }) {
  const full = season.spots === 0;
  return (
    <article className="season-card" style={{ "--c": season.colour }}>
      <div className="season-card__lane" aria-hidden="true" />
      <div className="season-card__body">
        <div className="season-card__top">
          <h2>{season.name}</h2>
          <SpotsBadge spots={season.spots} />
        </div>
        <p className="season-card__dates">
          {season.dates} · {season.weeks} weeks
        </p>
        <p>{season.blurb}</p>
        <div className="season-card__foot">
          <span className="price">£{season.price}</span>
          {full ? (
            <span className="btn btn--off" aria-disabled="true">Full</span>
          ) : (
            <Link className="btn" href={`/seasons/${season.id}`}>
              Sign up
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
