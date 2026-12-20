import { CaseStudies } from "@/components/CaseStudies";
import { Contact } from "@/components/Contact";
import { ContourField } from "@/components/ContourField";
import { Hero } from "@/components/Hero";
import { LiquidSheen } from "@/components/LiquidSheen";
import { Navbar } from "@/components/Navbar";
import { RecruiterDrawer } from "@/components/RecruiterDrawer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { education, experience, profile, skillGroups } from "@/lib/content";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ContourField />
      <div className="grain" aria-hidden="true" />
      <ScrollProgress />
      <LiquidSheen />
      <Navbar />
      <main id="main" className="relative">
        <Hero />

        <CaseStudies />

        <section id="experience" className="relative z-10 px-5 py-24 md:px-8">
          <div className="mx-auto max-w-6xl">
            <p className="kicker">Experience</p>
            <h2 className="display mt-3 text-4xl md:text-5xl">Six roles</h2>
            <ol className="mt-10">
              {experience.map((role, index) => (
                <li key={`${role.company}-${role.dates}`} className="role-row md:grid-cols-[4rem_1fr]">
                  <p className="display text-sm text-[#67e8f9]">{String(index + 1).padStart(2, "0")}</p>
                  <article>
                    <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                      <div>
                        <h3 className="display text-2xl">{role.company}</h3>
                        <p className="mt-1 text-zinc-300">{role.title}</p>
                      </div>
                      <p className="text-xs tracking-wide text-zinc-400">
                        {role.dates} · {role.location}
                      </p>
                    </div>
                    <ul className="mt-4 grid gap-3">
                      {role.bullets.map((bullet) => (
                        <li key={bullet} className="muted leading-7">{bullet}</li>
                      ))}
                    </ul>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="stack" className="relative z-10 px-5 py-24 md:px-8">
          <div className="mx-auto max-w-6xl">
            <p className="kicker">Technical stack</p>
            <h2 className="display mt-3 text-4xl md:text-5xl">Tools used in the work</h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {skillGroups.map((group) => (
                <article key={group.title} className="liquid rounded-[24px] p-6">
                  <h3 className="text-xl font-semibold tracking-tight">{group.title}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className="chip">{item}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="relative z-10 px-5 py-24 md:px-8">
          <div className="mx-auto max-w-6xl">
            <p className="kicker">Education</p>
            <h2 className="display mt-3 text-4xl md:text-5xl">Degrees</h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {education.map((item) => (
                <article key={item.school} className="liquid rounded-[24px] p-6">
                  <h3 className="display text-2xl">{item.school}</h3>
                  <p className="mt-2 text-zinc-300">{item.credential}</p>
                  <p className="mt-2 text-xs tracking-wide text-zinc-400">
                    {item.date}
                    {item.location ? ` · ${item.location}` : ""}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <footer className="relative z-10 px-5 pb-24 md:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 border-t border-white/10 py-6 text-sm text-zinc-400 md:flex-row md:items-center md:justify-between">
          <p>Jeet Patel · Boston, MA</p>
          <a href={profile.resumePath}>View resume PDF</a>
        </div>
      </footer>
      <RecruiterDrawer />
    </>
  );
}
