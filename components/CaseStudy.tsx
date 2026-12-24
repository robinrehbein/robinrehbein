import type { ReactNode } from "react";
import { caseStudies } from "@/lib/caseStudies.ts";

const box = "border-2 border-ink bg-paper-warm p-4 md:p-5";

function Box(props: { title: string; tech: string; className?: string }) {
  return (
    <div className={`${box} ${props.className ?? ""}`}>
      <p className="display text-lg md:text-xl font-semibold mb-2">{props.title}</p>
      <p className="font-serif italic text-green">{props.tech}</p>
    </div>
  );
}

/** Noah's layers: the clients, the core the two mobile apps share, the contracts shared with the backend, and the backend. */
function NoahArchitecture() {
  return (
    <figure className="mt-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Box title="Website" tech="React Router" className="md:row-span-3" />
        <Box title="Admin app" tech="React Router" className="md:row-span-2" />
        <Box title="Android" tech="Native UI" />
        <Box title="iOS" tech="Native UI" />
        <Box title="Shared core" tech="Kotlin Multiplatform: domain logic, API client" className="col-span-2 md:col-start-3" />
        <Box title="API contracts" tech="Kotlin Multiplatform: types, validation" className="col-span-2 md:col-span-3 md:col-start-2" />
        <Box title="Backend" tech="Kotlin and Ktor" className="col-span-2 md:col-span-4 print-shadow-green" />
      </div>
      <figcaption className="font-serif italic mt-6">
        What launches first: two native apps on one shared core, and contracts they have in common with the backend.
      </figcaption>
    </figure>
  );
}

/** PocketPi's path from the devices to the agents: phone and watch go through the relay, the terminal is local. */
function PocketPiArchitecture() {
  return (
    <figure className="mt-10">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <Box title="Phone" tech="Jetpack Compose" />
        <Box title="Watch" tech="Wear OS" />
        <Box title="Relay" tech="Forwards encrypted messages" className="col-span-2" />
        <Box title="Terminal" tech="On the computer itself" className="col-span-2 md:col-span-1 md:col-start-3 md:row-start-1 md:row-span-2" />
        <Box title="Hub" tech="TypeScript on Node: sessions, worktrees, approvals" className="col-span-2 md:col-span-3 print-shadow-green mb-3" />
        <Box title="pi" tech="Driver" />
        <Box title="Claude Code" tech="Driver" />
        <Box title="Other agents" tech="Driver for the Agent Client Protocol" className="col-span-2 md:col-span-1" />
      </div>
      <figcaption className="font-serif italic mt-6">
        From the pocket to the agent: the hub and the agents run on my own computer.
      </figcaption>
    </figure>
  );
}

const diagrams: Record<string, () => ReactNode> = { noah: NoahArchitecture, pocketpi: PocketPiArchitecture };

/** The longer story of a project, on its own page. Renders nothing for projects without one. */
export function CaseStudy({ slug }: { slug: string }) {
  const study = caseStudies[slug];
  if (!study) return null;
  const Diagram = diagrams[slug];
  return (
    <div className="shell">
      {study.sections.map((section) => (
        <section key={section.title} data-scroll-reveal className="grid md:grid-cols-[1fr_2fr] gap-6 md:gap-16 py-12 md:py-16 border-t-2 border-ink">
          <h2 className="display text-[clamp(1.6rem,3vw,2.4rem)] font-medium">{section.title}</h2>
          <div>
            {section.text.map((p) => <p key={p} className="max-w-prose mb-4 last:mb-0">{p}</p>)}
            {section.points && (
              <dl className={`max-w-prose ${section.text.length ? "mt-8" : ""}`}>
                {section.points.map((point) => (
                  <div key={point.title} className="border-t border-line py-5 first:border-t-0 first:pt-0 last:pb-0">
                    <dt className="font-serif text-lg font-semibold mb-1">{point.title}</dt>
                    <dd>{point.text}</dd>
                  </div>
                ))}
              </dl>
            )}
            {section.diagram && Diagram && <Diagram />}
          </div>
        </section>
      ))}
    </div>
  );
}
