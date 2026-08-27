import { skills } from "../data/skills";
import { professionalExperiences, educationExperiences, projectExperiences, IEducationExperience, IProfessionalExperience, IProjectExperience } from "../data";


export interface IRelatedItem {
  index: number,
  id: string,
  company: string,
  imageUrl: string,
  url: string,
  localization: string,
  initialDate: string,
  endDate: string,
  position: string,
  isCurrent: boolean,
  description: string,
  technologies: string[],
  details: string[],
  skills: string[],
  type: string
}

interface ISkillUsage {
  professional: IProfessionalExperience[];
  education: IEducationExperience[];
  projects: IProjectExperience[];
}

export function findSkillUsage(skillId: string): ISkillUsage {
  const skill = skills.find((s) => s.id === skillId);
  if (!skill) {
    return { professional: [], education: [], projects: [] };
  }

  const relatedProfessional = skill.related.filter((r) => r.type === "professional");
  const relatedEducation = skill.related.filter((r) => r.type === "education");
  const relatedProjects = skill.related.filter((r) => r.type === "project");

  const professionalUsage = relatedProfessional.map((r) => {
    const professional = professionalExperiences.find((p) => p.id === r.id);
    return professional ? { ...professional } : null;
  }).filter(notNull);

  const educationUsage = relatedEducation.map((r) => {
    const education = educationExperiences.find((e) => e.id === r.id);
    return education ? { ...education } : null;
  }).filter(notNull);

  const projectUsage = relatedProjects.map((r) => {
    const project = projectExperiences.find((p) => p.id === r.id);
    return project ? { ...project } : null;
  }).filter(notNull);

  return { professional: professionalUsage, education: educationUsage, projects: projectUsage };
}

function notNull<T>(
  value: T | null
): value is T {
  return value !== null;
}


export function focusElement(id: string) {
  const element = document.getElementById(id);

  if (!element) return;

  element.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });

  element.classList.remove("highlight-focus");

  // força reinício da animação
  void element.offsetWidth;

  element.classList.add("highlight-focus");

  setTimeout(() => {
    element.classList.remove("highlight-focus");
  }, 1500);
}