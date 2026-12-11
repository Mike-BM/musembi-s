import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight, MapPin, Phone, Clock, BookOpen, Users, Microscope, Briefcase, School, MessageSquare,
} from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { SERVICE_PHOTOS, PHOTOS } from "@/lib/photos";
import { AUDIENCES, BRAND } from "@/lib/site";
import { useSite } from "@/lib/portal/context";
import { btn, SectionHeading, CtaBand, WhatsAppIcon } from "@/components/site/ui";
import { Section, Ticks, More } from "@/components/site/blocks";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: BRAND.name,
      description:
        "Quality tuition and learning support, educational guidance, teacher development, research support, professional services and practical learning resources in Kikima, Makueni County, Kenya.",
      path: "/",
    }),
  component: Home,
});

const WHAT_WE_DO = [
  { slug: "tuition-learning-support", t: "Tuition and learner support", d: "Online and in-person tuition, revision, remedial learning, study skills and academic mentorship." },
  { slug: "teacher-support", t: "Teacher development and CBC/CBE support", d: "Professional learning, lesson planning, curriculum implementation, assessment and instructional improvement." },
  { slug: "educational-consultancy", t: "Educational consultancy", d: "Guidance and advisory support for learners, educators, parents, schools and institutions." },
  { slug: "research-academic-support", t: "Research and academic support", d: "Research-methodology guidance, data support, editing, proofreading and responsible academic development." },
  { slug: "language-services", t: "Professional and language services", d: "CVs, professional documents, English–Kiswahili and Kiswahili–English translation, editing and proofreading." },
  { slug: "digital-learning", t: "Digital learning and educational resources", d: "ICT-integrated learning, digital literacy, e-learning support and educational content." },
  { slug: "environmental-education", t: "Environmental education", d: "Conservation awareness, climate resilience learning and community sustainability initiatives." },
];

/** One icon per audience, in the same order as AUDIENCES. */
const AUDIENCE_ICONS = [BookOpen, Users, Microscope, Briefcase, School];

const WHY = [
  "A client-centred approach shaped around identified needs and agreed objectives.",
  "A commitment to integrity, quality, confidentiality and responsible practice.",
  "Practical educational support that builds understanding, skills and confidence.",
  "Flexible delivery through online sessions and in-person arrangements.",
  "Clear communication about scope, fees, timelines and expected outputs.",
];

function Home() {
  const { contact, whatsapp } = useSite();
  return (
    <>
      <section className="border-b border-border/60 bg-background pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
        <div className="container-site grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-sm bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary-deep">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
              {BRAND.name}
            </p>
            <h1 className="mt-5 font-display text-4xl font-normal leading-[1.12] text-primary-deep sm:text-5xl">
              {BRAND.tagline}
            </h1>
            <p className="mt-4 text-lg font-semibold text-primary sm:text-xl">{BRAND.strapline}</p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
              {BRAND.name} provides quality tuition and learning support, educational guidance, teacher development, research support, professional services and practical learning resources.
            </p>
            <More className="mt-2 max-w-xl">
              <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                <p>We work with learners, parents, educators, researchers, professionals, schools and institutions to strengthen knowledge, skills and opportunities for lifelong learning.</p>
                <p>Our approach is learner-centred, ethical and responsive to each client’s needs. Whether you are seeking academic support, professional development, research guidance or an educational programme for your institution, we work with you to identify suitable support and clear outcomes.</p>
              </div>
            </More>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link to="/services" className={btn.primary}>
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className={btn.outline}>
                Request a Consultation
              </Link>
              <a href={whatsapp()} target="_blank" rel="noopener noreferrer" className={btn.whatsapp}>
                <WhatsAppIcon />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-border bg-card shadow-lift">
              <img
                src={heroImg}
                alt="A consultant guiding a researcher through a document during a mentoring session"
                width={1280}
                height={1536}
                fetchPriority="high"
                className="aspect-[4/3] w-full object-cover object-[50%_28%]"
              />
              <ul className="space-y-3 p-5 text-sm text-muted-foreground sm:p-6">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>Based in Kikima, Makueni County, Kenya. Serving clients through in-person arrangements in Kenya and online services where suitable.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>Call or WhatsApp <a className="font-semibold text-primary hover:underline" href={`tel:+${contact.phoneIntl}`}>{contact.phoneDisplay}</a></span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>{contact.availability}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Section>
        <SectionHeading eyebrow="What we do" title="Educational support, professional guidance and practical solutions" intro="We bring these together through the following areas:" />
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {WHAT_WE_DO.map((w) => (
            <Link key={w.t} to="/services" className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <img
                src={SERVICE_PHOTOS[w.slug]}
                alt=""
                loading="lazy"
                width={900}
                height={563}
                className="aspect-[8/5] w-full border-b border-border/60 object-cover object-[50%_30%]"
              />
              <div className="p-3 sm:p-5">
                <h3 className="font-display text-sm leading-snug sm:text-lg text-primary-deep group-hover:text-primary">{w.t}</h3>
                <p className="mt-2 hidden text-sm leading-relaxed text-muted-foreground sm:block">{w.d}</p>
              </div>
            </Link>
          ))}
          <Link to="/contact" className="flex flex-col items-start justify-center gap-4 rounded-lg bg-primary-deep p-4 text-white sm:p-6 transition-shadow hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-gold text-primary-deep">
              <MessageSquare className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span className="font-display text-base leading-snug sm:text-xl">Not sure which service you need?</span>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
              Talk to us <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
        <div className="mt-8">
          <Link to="/services" className={btn.text}>
            View all services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>

      <Section tone="soft">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Who we support" title="Our services are designed for" />
            <ul className="mt-6 space-y-3">
              {AUDIENCES.map((a, i) => {
                const Icon = AUDIENCE_ICONS[i] ?? Users;
                return (
                  <li key={a} className="flex items-center gap-3 rounded-lg border border-border bg-card p-3 text-sm text-foreground/85">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-primary text-white">
                      <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span>{a}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Why work with us" title="What you can expect" />
            <Ticks className="mt-6" items={WHY} />
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <img
            src={PHOTOS.learningTogether}
            alt="A teacher and learners working together over books and a laptop in a school library"
            loading="lazy"
            width={1400}
            height={788}
            className="aspect-video w-full rounded-xl border border-border object-cover shadow-soft"
          />
          <div>
            <SectionHeading eyebrow="Our commitment" title="Education that is meaningful, inclusive and practical" />
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              We believe education should be meaningful, inclusive, practical and responsive to a changing world. We promote critical thinking, creativity, confidence, digital competence, responsible citizenship and lifelong learning.
            </p>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Tell us what you want to learn, develop or achieve."
        text="Contact Musembi S. Educational Consultancy to discuss the support or programme that meets your needs."
        button="Request a Consultation"
      />
    </>
  );
}
