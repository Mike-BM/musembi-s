import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight, Users, ClipboardCheck, Microscope, MonitorPlay, BookOpen, Briefcase, Leaf, Network,
  Presentation, MessagesSquare, GraduationCap, UsersRound, Globe2, School,
} from "lucide-react";
import { PageHero, CtaBand, btn } from "@/components/site/ui";
import { Section, H3, Prose, More } from "@/components/site/blocks";
import { TRAINING_AREAS } from "@/lib/site";
import { PHOTOS } from "@/lib/photos";
import { pageHead } from "@/lib/seo";

/** One icon per training area, in the same order as TRAINING_AREAS. */
const AREA_ICONS = [Users, ClipboardCheck, Microscope, MonitorPlay, BookOpen, Briefcase, Leaf, Network];

const FORMATS = [
  { t: "Workshops", icon: Presentation },
  { t: "Seminars", icon: MessagesSquare },
  { t: "Short courses", icon: GraduationCap },
  { t: "Group sessions", icon: UsersRound },
  { t: "Online learning", icon: Globe2 },
  { t: "Institutional engagements", icon: School },
];

export const Route = createFileRoute("/training")({
  head: () =>
    pageHead({
      title: "Training & Professional Development",
      description: "Workshops, seminars, short courses and tailored training for educators, institutions, professionals and community groups, designed around your objectives.",
      path: "/training",
    }),
  component: TrainingPage,
});

function TrainingPage() {
  return (
    <>
      <PageHero
        wide
        eyebrow="Training"
        title="Learning that builds practical knowledge, confidence and capability."
        intro="Musembi S. Educational Consultancy provides training and professional development support for learners, educators, institutions, professionals and community groups. Training is designed around participants’ needs and the objectives of the requesting organisation."
      />
      <Section>
        <div className="mb-12 grid gap-4 sm:grid-cols-2">
          <img
            src={PHOTOS.workshops}
            alt="A facilitator leading a workshop around a table"
            loading="lazy"
            width={900}
            height={300}
            className="aspect-[2/1] w-full rounded-lg border border-border object-cover object-[50%_35%]"
          />
          <img
            src={PHOTOS.lifelong}
            alt="Adult learners writing in a classroom"
            loading="lazy"
            width={900}
            height={300}
            className="aspect-[2/1] w-full rounded-lg border border-border object-cover object-[50%_35%]"
          />
        </div>
        <H3>Training areas</H3>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRAINING_AREAS.map((area, i) => {
            const Icon = AREA_ICONS[i] ?? BookOpen;
            return (
              <li key={area} className="flex items-start gap-4 rounded-lg border border-border bg-card p-5 sm:flex-col">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-primary text-white">
                  <Icon className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="text-sm leading-relaxed text-foreground/85">{area}</span>
              </li>
            );
          })}
        </ul>
        <div className="mt-14">
          <H3>Training formats</H3>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {FORMATS.map((f) => (
              <li key={f.t} className="flex flex-col items-center gap-2 rounded-lg bg-secondary/70 p-4 text-center text-xs font-semibold text-primary-deep">
                <f.icon className="h-6 w-6 text-gold" strokeWidth={1.5} aria-hidden="true" />
                {f.t}
              </li>
            ))}
          </ul>
          <More label="How formats are agreed" className="mt-4">
          <Prose className="text-sm">
            <p>
              Depending on programme requirements, training may be delivered through workshops, seminars, short courses, group sessions, online learning or tailored institutional engagements. Programme objectives, content, participant numbers, delivery mode, duration, materials and fees are agreed before confirmation.
            </p>
          </Prose>
          </More>
        </div>
      </Section>
      <Section tone="soft">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <H3>Request a tailored training programme</H3>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">Discuss your organisation’s capacity-development needs. Tell us who the participants are, your objectives, preferred dates and whether you prefer online or in-person delivery.</p>
          </div>
          <Link to="/contact" search={{ service: "Workshops and training" }} className={btn.primary}>
            <span>Request a Training Programme</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
