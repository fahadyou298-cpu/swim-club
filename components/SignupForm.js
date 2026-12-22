"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { levels } from "@/lib/seasons";

export default function SignupForm({ seasonId }) {
  const router = useRouter();
  const [level, setLevel] = useState("");
  const [error, setError] = useState("");

  function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const swimmer = String(f.get("swimmer") || "").trim();
    const parent = String(f.get("parent") || "").trim();
    const email = String(f.get("email") || "").trim();
    if (!swimmer || !parent || !email || !level) {
      setError("Please fill in every box and pick a group.");
      return;
    }
    // Kept in this browser tab only, so names never go in the web address.
    sessionStorage.setItem("signup", JSON.stringify({ swimmer, parent, email, level }));
    router.push(`/confirm?season=${seasonId}`);
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <label>
        Swimmer's first name
        <input name="swimmer" autoComplete="off" />
      </label>

      <fieldset>
        <legend>Group</legend>
        <div className="levels">
          {levels.map((l) => (
            <label key={l.id} className={`level ${level === l.id ? "level--on" : ""}`}>
              <input type="radio" name="level" value={l.id} checked={level === l.id} onChange={() => setLevel(l.id)} />
              <b>{l.name}</b>
              <small>Ages {l.ages} · {l.note}</small>
            </label>
          ))}
        </div>
      </fieldset>

      <label>
        Parent's name
        <input name="parent" autoComplete="name" />
      </label>
      <label>
        Parent's email
        <input name="email" type="email" autoComplete="email" />
      </label>

      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn btn--big" type="submit">Confirm sign-up</button>
    </form>
  );
}
