import { createContext } from "react";
import type { Resume, Experience } from "@/types/Resume";

export interface ResumeContextData {
  resume: Resume;
  //Campos simples
  updateField: <K extends keyof Resume>(field: K, value: Resume[K]) => void;

  //cursos
  addCourse: () => void;
  updateCourse: (
    index: number,
    field: "name" | "endDate",
    value: string,
  ) => void;
  removeCourse: (index: number) => void;

  //Experiencias
  addExperience: () => void;
  updateExperience: <K extends keyof Experience>(
    index: number,
    field: K,
    value: Experience[K],
  ) => void;
  removeExperience: (index: number) => void;
}

export const ResumeContext = createContext<ResumeContextData | null>(null);
