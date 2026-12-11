import { createFileRoute } from "@tanstack/react-router";
import { Eye, Target, GraduationCap, BookOpen, Briefcase, Leaf, ShieldCheck, Users, Sprout } from "lucide-react";
import { PageHero, CtaBand, SectionHeading } from "@/components/site/ui";
import { Section, Prose, H3, More } from "@/components/site/blocks";
import { VALUES } from "@/lib/site";
import founderImg from "@/assets/samuel-musembi.jpg";
import { PHOTOS } from "@/lib/photos";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: "About Us",
      description: "Who we are, our vision, mission, values and approach, and the leadership of Samuel Musembi, Founder and Director/CEO.",
      path: "/about",
    }),
  component: AboutPage,
});

const CREDENTIALS = [
  { icon: GraduationCap, t: "Academic qualification", d: "Bachelor of Education (Arts) in Kiswahili and Geography, Second Class Honours (Upper Division), Machakos University (Class of 2026). Trained in pedagogy, curriculum implementation, lesson planning, learner assessment, classroom management, educational research and inclusive, learner-centred instruction." },
  { icon: BookOpen, t: "Teaching and educational practice", d: "Kiswahili, Geography and Social Studies educator with practical teaching experience across senior and junior school institutions in Kenya, specialising in Competency-Based Education (CBE/CBC) and ICT-integrated teaching." },
  { icon: Briefcase, t: "Consultancy leadership (3+ years)", d: "Leads Musembi S. Educational Consultancy in delivering personalised tuition and learning support, teacher professional development, ethical research and academic guidance, English–Kiswahili and Kiswahili–English translation, professional documentation, professional development and educational resource development." },
  { icon: Leaf, t: "Community and environmental engagement", d: "Advocates for environmental awareness, conservation learning, climate change and resilient education, waste-management awareness and community sustainability initiatives that support responsible citizenship and community development." },
];

function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Every learner, educator and institution has potential." intro="Musembi S. Educational Consultancy was established from the belief that potential can be developed through quality education, purposeful guidance, meaningful mentorship and continuous support." />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <Prose>
            <h2 className="font-display text-2xl text-primary-deep">Who we are</h2>
            <p>We provide educational and professional services that respond to the needs of learners, educators, researchers, professionals, institutions and communities. Our work brings together learning support, educational consultancy, mentorship, research guidance, professional development, language services and practical educational resources.</p>
            <More>
              <p>We view education as more than the acquisition of certificates or examination results. It is a foundation for personal growth, social progress and sustainable development. We therefore encourage critical thinking, creativity, confidence, ethical leadership, digital competence, practical skills and lifelong learning.</p>
            </More>
            <img
              src={PHOTOS.guidedStudy}
              alt="A teacher guiding learners through a textbook in a library"
              loading="lazy"
              width={1400}
              height={788}
              className="mt-6 aspect-video w-full rounded-lg border border-border object-cover"
            />
          </Prose>
          <div className="space-y-6">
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
        </div>
      </Section>

      <Section tone="soft">
        <SectionHeading eyebrow="Our core values" title="What guides our work" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map((v) => (
            <div key={v.title} className="rounded-lg border border-border bg-card p-6">
              <span className="grid h-10 w-10 place-items-center rounded-md border border-border/60 bg-secondary text-primary">
                <v.icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg text-primary-deep">{v.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <Prose>
            <h2 className="font-display text-2xl text-primary-deep">Our approach</h2>
            <p>We begin by listening and understanding the client’s needs and intended outcomes. We then agree on the scope of work, deliverables, timeline and fee before work starts. We value clear communication, confidentiality, collaboration and responsible use of information.</p>
            <h2 className="pt-4 font-display text-2xl text-primary-deep">Where we operate</h2>
            <p>The Consultancy is based in Kikima Town, Mbooni West Sub-County, Makueni County, Kenya. Services may be delivered in person by arrangement, online and through appropriate institutional or community partnerships. Support outside Kenya may be arranged where suitable and legally permitted.</p>
            <img
              src={PHOTOS.partnerships}
              alt="Partnerships: a handshake between professionals, with colleagues smiling behind"
              loading="lazy"
              width={704}
              height={388}
              className="mt-2 w-full rounded-lg border border-border object-cover"
            />
          </Prose>
          <div className="overflow-hidden rounded-lg border border-border bg-card">
            <div className="grid gap-0 sm:grid-cols-[14rem_1fr]">
              <figure className="bg-secondary/40 sm:h-full">
                <img
                  src={founderImg}
                  alt="Samuel Musembi, Founder and Director/CEO of Musembi S. Educational Consultancy"
                  width={720}
                  height={720}
                  loading="lazy"
                  className="aspect-square w-full object-cover object-top sm:aspect-auto sm:h-full"
                />
              </figure>
              <div className="p-6 sm:p-8">
                <h2 className="font-display text-2xl text-primary-deep">Founder and leadership</h2>
                <p className="mt-1 text-sm font-semibold text-primary">Samuel Musembi · Founder and Director/CEO</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Samuel Musembi is the Founder and Director/CEO of Musembi S. Educational Consultancy. He provides leadership and direction for the Consultancy’s work and its commitment to educational support, mentorship, research, professional services and responsible practice.</p>
                <More className="mt-2">
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">With over three years of experience offering educational, linguistic and professional services, he brings together classroom teaching experience, Competency-Based Education (CBE/CBC) practice, data-driven research support, technical writing and bilingual communication. His approach is grounded in the belief that education should go beyond syllabus coverage to build measurable understanding, digital competence, critical thinking and lifelong capabilities.</p>
                </More>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="soft">
        <SectionHeading eyebrow="Credentials & experience" title="Experience behind the work" />
        <div className="mt-8 grid items-start gap-4 md:grid-cols-2">
          {CREDENTIALS.map((c) => (
            <div key={c.t} className="rounded-lg border border-border bg-card p-6">
              <c.icon className="mb-3 h-8 w-8 text-gold" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="font-display text-lg text-primary-deep">{c.t}</h3>
              <More className="mt-1">
                <p className="text-sm leading-relaxed text-muted-foreground">{c.d}</p>
              </More>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Professional standards" title="Safeguarding, inclusion and responsible practice" />
        <div className="mt-8 grid items-start gap-4 md:grid-cols-3">
          {[
            { icon: ShieldCheck, t: "Safeguarding and learner well-being", d: "The dignity, safety and well-being of learners are important to us. We seek to maintain respectful learning environments, appropriate professional boundaries and responsible communication. Where activities involve children, young people or other vulnerable learners, applicable safeguarding and child-protection requirements are observed." },
            { icon: Users, t: "Inclusion and equal opportunity", d: "We value fairness, dignity and equal opportunity. We respect diversity and seek to make our services accessible and responsive to different educational needs and circumstances. Clients may inform us of reasonable access or learning-support needs when making an enquiry." },
            { icon: Sprout, t: "Responsible environmental practice", d: "Environmental and community activities are planned with attention to safety, appropriate permissions, supervision and relevant precautions. Hazardous waste, chemicals, sharp objects and contaminated materials are handled only by competent persons using appropriate protective measures." },
          ].map((c) => (
            <div key={c.t} className="rounded-lg border border-border bg-card p-6">
              <c.icon className="mb-3 h-8 w-8 text-gold" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="font-display text-lg text-primary-deep">{c.t}</h3>
              <More className="mt-1">
                <p className="text-sm leading-relaxed text-muted-foreground">{c.d}</p>
              </More>
            </div>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
