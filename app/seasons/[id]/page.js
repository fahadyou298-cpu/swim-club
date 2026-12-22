import Link from "next/link";
import { notFound } from "next/navigation";
import SignupForm from "@/components/SignupForm";
import SpotsBadge from "@/components/SpotsBadge";
import Steps from "@/components/Steps";
import { getSeason, seasons } from "@/lib/seasons";

export function generateStaticParams() {
  return seasons.map((s) => ({ id: s.id }));
}

export default async function SeasonPage({ params }) {
  const { id } = await params;
  const season = getSeason(id);
  if (!season) notFound();

  return (
    <>
      <Link href="/" className="back">← All seasons</Link>
      <Steps current={2} />
      <section className="panel" style={{ "--c": season.colour }}>
        <div className="season-card__top">
          <h1>{season.name}</h1>
          <SpotsBadge spots={season.spots} />
        </div>
        <p className="season-card__dates">{season.dates} · {season.weeks} weeks · £{season.price}</p>
        {season.spots === 0 ? (
          <p className="error">This season is full. Please pick another one.</p>
        ) : (
          <SignupForm seasonId={season.id} />
        )}
      </section>
    </>
  );
}
