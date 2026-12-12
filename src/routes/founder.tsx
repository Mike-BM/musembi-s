import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Eye, Target } from "lucide-react";
import { PageHero, CtaBand, SectionHeading, btn } from "@/components/site/ui";
import { Section, Prose, H3 } from "@/components/site/blocks";
import founderImg from "@/assets/samuel-musembi.jpg";
import { CREDENTIALS, FOUNDER } from "@/lib/founder";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/founder")({
  head: () =>
    pageHead({
      title: "Founder and Leadership",
      description: "Samuel Musembi, Founder and Director/CEO of Musembi S. Educational Consultancy: background, experience, leadership and vision.",
      path: "/founder",
    }),
  component: FounderPage,
});

function FounderPage() {
  return (
    <>
      <PageHero
        wide
        eyebrow="Founder and Leadership"
        title={FOUNDER.name}
        intro={`${FOUNDER.role}, Musembi S. Educational Consultancy`}
      />

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[20rem_1fr] lg:gap-14">
          <figure className="mx-auto w-full max-w-xs overflow-hidden rounded-xl border border-border bg-card shadow-soft lg:sticky lg:top-24 lg:max-w-none">
            <img
              src={founderImg}
              alt={`${FOUNDER.name}, ${FOUNDER.role} of Musembi S. Educational Consultancy`}
              width={720}
              height={720}
              className="aspect-square w-full object-cover object-top"
            />
            <figcaption className="p-4 text-center">
              <p className="font-display text-lg text-primary-deep">{FOUNDER.name}</p>
              <p className="text-sm font-semibold text-primary">{FOUNDER.role}</p>
            </figcaption>
          </figure>

          <div>
            <Prose className="max-w-none">
              <h2 className="font-display text-2xl text-primary-deep">Biography</h2>
              <p>{FOUNDER.intro}</p>
              <p>{FOUNDER.experience}</p>
            </Prose>
            <div className="mt-8">
              <Link to="/about" className={btn.text}>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to About Us</span>
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="soft">
        <SectionHeading eyebrow="Professional background" title="Experience and leadership" />
        <div className="mt-8 grid items-start gap-4 md:grid-cols-2">
          {CREDENTIALS.map((c) => (
            <div key={c.t} className="rounded-lg border border-border bg-card p-6">
              <c.icon className="mb-3 h-8 w-8 text-gold" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="font-display text-lg text-primary-deep">{c.t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{c.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Vision" title="The direction of the Consultancy" />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-lg border border-border bg-card p-6">
            <Eye className="mb-3 h-8 w-8 text-gold" strokeWidth={1.5} aria-hidden="true" />
            <H3>Our vision</H3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">To inspire and equip learners, educators, professionals and institutions to excel in the 21st century through knowledge, skills and purposeful guidance.</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6">
            <Target className="mb-3 h-8 w-8 text-gold" strokeWidth={1.5} aria-hidden="true" />
            <H3>Our mission</H3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">To deliver high-quality, accessible and innovative educational and professional services that empower learners, educators, professionals and institutions through learning, mentorship, consultancy and support.</p>
          </div>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
