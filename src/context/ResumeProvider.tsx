import { useState } from "react";
import { ResumeContext } from "./ResumeContext";
import type { Resume } from "@/types/Resume";

export function ResumeProvider({ children }: { children: React.ReactNode }) {
  const [resume, setResume] = useState<Resume>({
    name: "",
    age: 0,
    email: "",
    phone: "",
    adress: "",
    graduation: "",
    courses: [{ name: "", endDate: "" }],
    role: "",
    summary: "",
    experiences: [
      {
        company: "",
        role: "",
        startDate: "",
        endDate: "",
        current: false,
        description: "",
      },
    ],
    education: "",
  });

  function updateField<K extends keyof Resume>(field: K, value: Resume[K]) {
    setResume((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  function addCourse() {
    setResume((prev) => ({
      ...prev,
      courses: [...prev.courses, { name: "", endDate: "" }],
    }));
  }

  function updateCourse(
    index: number,
    field: "name" | "endDate",
    value: string,
  ) {
    setResume((prev) => ({
      ...prev,
      courses: prev.courses.map((course, i) =>
        i === index ? { ...course, [field]: value } : course,
      ),
    }));
  }

  function removeCourse(index: number) {
    setResume((prev) => ({
      ...prev,
      courses: prev.courses.filter((_, i) => i !== index),
    }));
  }

  function addExperience() {
    setResume((prev) => ({
      ...prev,
      experiences: [
        ...prev.experiences,
        {
          company: "",
          role: "",
          startDate: "",
          endDate: "",
          current: false,
          description: "",
        },
      ],
    }));
  }

  function updateExperience(
    index: number,
    field: keyof Resume["experiences"][0],
    value: string | boolean,
  ) {
    setResume((prev) => ({
      ...prev,
      experiences: prev.experiences.map((exp, i) =>
        i === index ? { ...exp, [field]: value } : exp,
      ),
    }));
  }

  function removeExperience(index: number) {
    setResume((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((_, i) => i !== index),
    }));
  }

  return (
    <ResumeContext.Provider
      value={{
        resume,
        updateField,
        addCourse,
        updateCourse,
        removeCourse,
        addExperience,
        updateExperience,
        removeExperience,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
}
