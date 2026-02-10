import { forwardRef } from "react";
import { useResume } from "@/context/useResume";
import { ResumeField } from "../ResumeField";
import { Title } from "../Title";

export const ResumePreview = forwardRef<HTMLDivElement>((_, ref) => {
  const { resume } = useResume();

  return (
    <div
      ref={ref}
      id="resume-preview"
      className="border rounded-lg p-6 min-h-[400px] space-y-2 bg-white"
    >
      <h1 className="text-2xl font-bold text-gray-800 text-start">
        {resume.name || "Seu nome aqui"}
      </h1>

      <p className="text-sm text-gray-600 text-start">{resume.age} anos</p>

      <hr className="my-4 border-gray-300" />

      <div className="py-4">
        <Title title="Dados Pessoais" />
        <ResumeField label="Email" value={resume.email} />
        <ResumeField label="Telefone" value={resume.phone} />
        <ResumeField label="Endereço" value={resume.adress} />
      </div>

      <div>
        <Title title="Cargo Desejado" />
        <p className="text-sm text-start">{resume.role}</p>
      </div>

      <div>
        <Title title="Resumo Profissional" />
        <p className="text-sm text-start">{resume.summary}</p>
      </div>

      <div>
        <Title title="Formação" />
        <ResumeField label="Escolaridade" value={resume.education} />
        <ResumeField label="Graduação" value={resume.graduation} />

        {resume.courses.length > 0 && (
          <div>
            <h3 className="text-xl font-semibold text-gray-800 text-start">
              Cursos Complementares
            </h3>

            <ul className="list-disc ml-4 space-y-1 text-start">
              {resume.courses.map((course, index) => (
                <li key={index}>
                  {course.name}
                  {course.endDate && ` — Conclusão: ${course.endDate}`}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {resume.experiences.length > 0 && (
        <div className="mt-4">
          <Title title="Experiência Profissional" />

          <div className="space-y-3">
            {resume.experiences.map((exp, index) => (
              <div key={index} className="text-start">
                <p className="font-semibold text-gray-800">{exp.company}</p>
                <p className="text-sm text-gray-700">{exp.role}</p>
                <p className="text-sm text-gray-600">
                  {exp.startDate} — {exp.current ? "Atual" : exp.endDate}
                </p>
                <p className="text-sm text-gray-600">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
});

ResumePreview.displayName = "ResumePreview";
