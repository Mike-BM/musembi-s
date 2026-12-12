import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/lib/site";
import { Scene, type SceneName } from "./art";
import { More, Ticks } from "./blocks";
import { SERVICE_PHOTOS } from "@/lib/photos";

const SERVICE_ART: Record<string, SceneName> = {
  "educational-consultancy": "consultancy",
  "tuition-learning-support": "tuition",
  "mentorship-guidance": "mentorship",
  "teacher-support": "teaching",
  "curriculum-cbc-cbe": "curriculum",
  "research-academic-support": "research",
  "career-professional": "career",
  "language-services": "language",
  "content-resource-development": "resources",
  "digital-learning": "digital",
  "workshops-training": "workshop",
  "educational-projects": "projects",
  "environmental-education": "environment",
};

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="group overflow-hidden rounded-lg border border-border bg-card shadow-2xs transition-shadow hover:shadow-soft">
      {/* Phones: small picture beside the title. Larger screens: picture on top. */}
      <div className="flex items-center gap-4 p-4 pb-0 sm:block sm:p-0">
        <div className="w-24 shrink-0 overflow-hidden rounded-md sm:w-full sm:rounded-none">
          {SERVICE_PHOTOS[service.slug] ? (
            <img
              src={SERVICE_PHOTOS[service.slug]}
              alt=""
              loading="lazy"
              width={2104}
              height={704}
              className="aspect-[8/5] w-full object-cover object-[50%_30%] sm:aspect-[2/1]"
            />
          ) : (
            <Scene
              name={SERVICE_ART[service.slug] ?? "consultancy"}
              className="aspect-[8/5] sm:aspect-[2/1]"
            />
          )}
        </div>
        <h3 className="font-display text-lg font-normal leading-snug text-primary-deep sm:px-5 sm:pt-5">
          {service.title}
        </h3>
      </div>
      <div className="px-4 pb-4 pt-3 sm:px-5 sm:pb-5">
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground group-has-[details[open]]:line-clamp-none">
          {service.summary}
        </p>
        <More label="Details" className="mt-1">
          {service.deliverables.length > 0 && (
            <>
              <p className="mb-2 text-[0.7rem] font-bold uppercase tracking-wider text-primary/80">
                May include
              </p>
              <Ticks className="text-xs" items={service.deliverables.slice(0, 4)} />
            </>
          )}
          <p className="mt-3 text-xs text-muted-foreground">For: {service.audience}</p>
        </More>
        <div className="mt-2 flex justify-end border-t border-border/40 pt-3">
          <Link
            to="/contact"
            search={{ service: service.title }}
            aria-label={`Enquire about ${service.title}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-deep"
          >
            <span>Enquire</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
