"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getSeason, levels } from "@/lib/seasons";

export default function Confirmation() {
  const season = getSeason(useSearchParams().get("season"));
  const [data, setData] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setData(JSON.parse(sessionStorage.getItem("signup")));
    } catch {}
    setReady(true);
  }, []);

  if (!ready) return <p>Loading…</p>;

  if (!season || !data) {
    return (
      <section className="panel">
        <h1>Nothing to confirm yet</h1>
        <p>Pick a season first, then fill in the sign-up form.</p>
        <Link className="btn" href="/">See seasons</Link>
      </section>
    );
  }

  const level = levels.find((l) => l.id === data.level);
  return (
    <section className="panel done" style={{ "--c": season.colour }}>
      <div className="tick" aria-hidden="true">
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
      </div>
      <h1>{data.swimmer} is signed up!</h1>
      <p>We've saved a place in <b>{season.name}</b>. The coach will contact you at {data.email}.</p>
      <dl className="summary">
        <dt>Season</dt><dd>{season.name}</dd>
        <dt>Dates</dt><dd>{season.dates}</dd>
        <dt>Group</dt><dd>{level?.name} (ages {level?.ages})</dd>
        <dt>Parent</dt><dd>{data.parent}</dd>
        <dt>Price</dt><dd>£{season.price}</dd>
      </dl>
      <Link className="btn" href="/">Back to seasons</Link>
    </section>
  );
}
