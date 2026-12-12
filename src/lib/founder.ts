import { GraduationCap, BookOpen, Briefcase, Leaf, type LucideIcon } from "lucide-react";

export const FOUNDER = {
  name: "Samuel Musembi",
  role: "Founder and Director/CEO",
  intro:
    "Samuel Musembi is the Founder and Director/CEO of Musembi S. Educational Consultancy. He provides leadership and direction for the Consultancy’s work and its commitment to educational support, mentorship, research, professional services and responsible practice.",
  experience:
    "With over three years of experience offering educational, linguistic and professional services, he brings together classroom teaching experience, Competency-Based Education (CBE) practice, data-driven research support, technical writing and bilingual communication. His approach is grounded in the belief that education should go beyond syllabus coverage to build measurable understanding, digital competence, critical thinking and lifelong capabilities.",
};

export const CREDENTIALS: { icon: LucideIcon; t: string; d: string }[] = [
  { icon: GraduationCap, t: "Academic qualification", d: "Bachelor of Education (Arts) in Kiswahili and Geography, Second Class Honours (Upper Division), Machakos University (Class of 2026). Trained in pedagogy, curriculum implementation, lesson planning, learner assessment, classroom management, educational research and inclusive, learner-centred instruction." },
  { icon: BookOpen, t: "Teaching and educational practice", d: "Kiswahili, Geography and Social Studies educator with practical teaching experience across senior and junior school institutions in Kenya, specialising in Competency-Based Education (CBE) and ICT-integrated teaching." },
  { icon: Briefcase, t: "Consultancy leadership (3+ years)", d: "Leads Musembi S. Educational Consultancy in delivering personalised tuition and learning support, teacher professional development, ethical research and academic guidance, English–Kiswahili and Kiswahili–English translation, professional documentation, professional development and educational resource development." },
  { icon: Leaf, t: "Community and environmental engagement", d: "Advocates for environmental awareness, conservation learning, climate change and resilient education, waste-management awareness and community sustainability initiatives that support responsible citizenship and community development." },
];
