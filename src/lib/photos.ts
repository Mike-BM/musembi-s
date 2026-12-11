import consultancy from "@/assets/services/educational-consultancy.jpg";
import tuition from "@/assets/services/tuition-learning-support.jpg";
import mentorship from "@/assets/services/mentorship-guidance.jpg";
import teacher from "@/assets/services/teacher-support.jpg";
import curriculum from "@/assets/services/curriculum-cbc-cbe.jpg";
import research from "@/assets/services/research-academic-support.jpg";
import career from "@/assets/services/career-professional.jpg";
import language from "@/assets/services/language-services.jpg";
import content from "@/assets/services/content-resource-development.jpg";
import digital from "@/assets/services/digital-learning.jpg";
import workshops from "@/assets/services/workshops-training.jpg";
import projects from "@/assets/services/educational-projects.jpg";
import environment from "@/assets/services/environmental-education.jpg";
import lifelong from "@/assets/services/lifelong-learning.jpg";
import partnerships from "@/assets/services/partnerships.jpg";
import learningTogether from "@/assets/services/learning-together.jpg";
import guidedStudy from "@/assets/services/guided-study.jpg";

/** One real photo per service, keyed by service slug. */
export const SERVICE_PHOTOS: Record<string, string> = {
  "educational-consultancy": consultancy,
  "tuition-learning-support": tuition,
  "mentorship-guidance": mentorship,
  "teacher-support": teacher,
  "curriculum-cbc-cbe": curriculum,
  "research-academic-support": research,
  "career-professional": career,
  "language-services": language,
  "content-resource-development": content,
  "digital-learning": digital,
  "workshops-training": workshops,
  "educational-projects": projects,
  "environmental-education": environment,
};

export const PHOTOS = { lifelong, partnerships, learningTogether, guidedStudy, workshops };
