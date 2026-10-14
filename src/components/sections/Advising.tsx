import { profile } from "../../data/profile";

export function Advising() {
  return (
    <section id="advising" className="border-b border-section py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="section-label mb-3">Advising</p>
        <h2 className="section-title">Ask me about</h2>
        <p className="mt-4 max-w-2xl text-lg text-body">
          Topics I dig into with teams — architecture reviews, platform
          design, and applied AI in production.
        </p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {profile.askMeAbout.map((topic) => (
            <li
              key={topic}
              className="flex gap-3 rounded-2xl border border-line bg-surface/60 px-5 py-4 text-body dark:border-white/10 dark:bg-white/5"
            >
              <span className="mt-0.5 font-serif text-gold" aria-hidden>
                →
              </span>
              <span>{topic}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
