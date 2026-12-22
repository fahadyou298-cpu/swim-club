import SeasonCard from "@/components/SeasonCard";
import Steps from "@/components/Steps";
import { seasons } from "@/lib/seasons";

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>Pick a season, we'll teach the swimming.</h1>
        <p>Small groups, friendly coaches, and a warm pool. Choose a season to sign up your child.</p>
      </section>
      <Steps current={1} />
      <div className="grid">
        {seasons.map((s) => (
          <SeasonCard key={s.id} season={s} />
        ))}
      </div>
    </>
  );
}
