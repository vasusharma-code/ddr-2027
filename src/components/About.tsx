import Image from "next/image";
import { about, contest } from "@/content/site";

/** About — what DD Robocon is, the road to ABU, and the institutions behind it. */
export function About() {
  return (
    <section aria-labelledby="about-heading" className="section bg-surface-alt">
      <div className="container-apple">
        <div className="reveal max-w-[46ch]">
          <p className="eyebrow mb-4">The championship</p>
          <h2 id="about-heading" className="title-section mb-5">
            One arena. One team. One country.
          </h2>
          <p className="body-copy">{about.intro}</p>
        </div>

        {/* Journey — three steps */}
        <ol className="mt-16 grid gap-4 sm:grid-cols-3">
          {about.path.map((step) => (
            <li
              key={step.step}
              className="reveal card card-lift group relative overflow-hidden p-7"
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              />
              <span className="num-tabular text-[13px] font-semibold tracking-[0.08em] text-accent">
                {step.step}
              </span>
              <h3 className="mt-3 text-xl font-semibold tracking-[-0.017em] text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{step.detail}</p>
            </li>
          ))}
        </ol>

        {/* Institutions */}
        <div className="reveal mt-16">
          <p className="mb-6 text-[13px] font-medium uppercase tracking-[0.06em] text-ink-2">
            Organized by Doordarshan with host institutions
          </p>
          <ul className="flex flex-wrap items-center gap-x-10 gap-y-5">
            {about.institutions.map((org) => (
              <li key={org.name} className="flex items-center gap-3">
                <Image
                  src={org.logo}
                  alt=""
                  width={40}
                  height={40}
                  className="h-9 w-auto object-contain"
                />
                <div>
                  <p className="text-[15px] font-semibold tracking-[-0.01em] text-ink">{org.name}</p>
                  <p className="text-[13px] text-ink-2">{org.role}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-[52ch] text-[13px] leading-relaxed text-ink-2">
            Internationally, {contest.title} is owned by {contest.organizer} and hosted in 2027
            by {contest.hostCommittee} in {contest.host}.
          </p>
        </div>
      </div>
    </section>
  );
}
