export type ResumeLanguage = "ko" | "en";

export type ResumeSkillGroup = {
  title: string;
  items: readonly string[];
};

export type ResumeContactItem = {
  label: string;
  value: string;
  href?: string;
};

export type ResumeExperienceEntry = {
  period: string;
  title: string;
  company: string;
  location: string;
  employmentType: string;
  summary: string;
  stack: readonly string[];
};

export type ResumeProjectEntry = {
  title: string;
  year: string;
  category: string;
  description: string;
  highlights: readonly string[];
  tags: readonly string[];
  links: readonly {
    label: string;
    url: string;
  }[];
};

export type ResumeEducationEntry = {
  school: string;
  degree: string;
  period: string;
  note: string;
};

export type ResumeActivityEntry = {
  title: string;
  detail: string;
  period: string;
  link: string;
};

export type ResumeTimelineEntry = {
  period: string;
  label: string;
};

export type ResumeLabels = {
  role: string;
  summary: string;
  contact: string;
  skills: string;
  experience: string;
  projects: string;
  education: string;
  activities: string;
  timeline: string;
};

export type ResumeDocument = {
  language: ResumeLanguage;
  filenameBase: string;
  name: string;
  role: string;
  location: string;
  summary: readonly string[];
  labels: ResumeLabels;
  contact: readonly ResumeContactItem[];
  skills: readonly ResumeSkillGroup[];
  experiences: readonly ResumeExperienceEntry[];
  projects: readonly ResumeProjectEntry[];
  education: readonly ResumeEducationEntry[];
  activities: readonly ResumeActivityEntry[];
  timeline: readonly ResumeTimelineEntry[];
};
