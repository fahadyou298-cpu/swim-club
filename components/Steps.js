const names = ["Choose a season", "Sign up", "Confirmed"];

// Shows where the parent is: 1 seasons, 2 sign up, 3 confirmation.
export default function Steps({ current }) {
  return (
    <ol className="steps" aria-label="Progress">
      {names.map((n, i) => (
        <li key={n} className={i + 1 <= current ? "on" : ""} aria-current={i + 1 === current ? "step" : undefined}>
          <span>{i + 1}</span>
          {n}
        </li>
      ))}
    </ol>
  );
}
