import { listCategories, skills } from "./skills";
import { certificates } from "./certificates";
import { professionalExperiences } from "./professional";
import { educationExperiences } from "./education";
import { projectExperiences } from "./project";
import { courses } from "./courses";
import { books, booksIntro } from "./books";

import type { IProfessionalExperience } from "./professional";
import type { IEducationExperience } from "./education";
import type { IProjectExperience } from "./project";
import type { ISkill } from "./skills";
import type { ICertificate } from "./certificates";
import type { ICourse } from "./courses";
import type { IBook } from "./books";

export {
  skills,
  certificates,
  professionalExperiences,
  educationExperiences,
  projectExperiences,
  courses,
  books,
  booksIntro,
  listCategories,
};
export type {
  IProfessionalExperience,
  IEducationExperience,
  IProjectExperience,
  ISkill,
  ICertificate,
  ICourse,
  IBook,
};
