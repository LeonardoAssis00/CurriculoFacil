import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useResume } from "@/context/useResume";

export function PersonalDataForm() {
  const {
    resume,
    updateField,
    addCourse,
    updateCourse,
    removeCourse,
    addExperience,
    updateExperience,
    removeExperience,
  } = useResume();
  return (
    <section className="space-y-4">
      {/* Cabeçalho */}
      <div className="space-y-2">
        <Label htmlFor="name">Nome completo</Label>
        <Input
          id="name"
          placeholder="Seu nome aqui..."
          value={resume.name}
          onChange={(e) => updateField("name", e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="age">Idade</Label>
        <Input
          id="age"
          placeholder="Digite sua idade..."
          value={resume.age}
          onChange={(e) => updateField("age", Number(e.target.value))}
        />
      </div>

      {/* Dados Pessoais */}
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          placeholder="Digite seu email..."
          value={resume.email}
          onChange={(e) => updateField("email", e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="telefone">Telefone</Label>
        <Input
          id="telefone"
          placeholder="Digite seu telefone..."
          value={resume.phone}
          onChange={(e) => updateField("phone", e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="adress">Endereço</Label>
        <Input
          id="adress"
          placeholder="Digite seu endereço..."
          value={resume.adress}
          onChange={(e) => updateField("adress", e.target.value)}
        />
      </div>

      {/* Cargo */}
      <div className="space-y-2">
        <Label htmlFor="role">Cargo desejado</Label>
        <Input
          id="role"
          placeholder="Ex: Desenvolvedor front-end"
          value={resume.role}
          onChange={(e) => updateField("role", e.target.value)}
        />
      </div>

      {/* Resumo Profissional */}
      <div className="space-y-2">
        <Label htmlFor="summary">Resumo profissional</Label>
        <Textarea
          id="summary"
          placeholder="Seu resumo aqui..."
          value={resume.summary}
          onChange={(e) => updateField("summary", e.target.value)}
          rows={4}
        />
      </div>

      {/* Formação */}
      <div className="space-y-2">
        <Label htmlFor="education">Formação</Label>
        <Input
          id="education"
          placeholder="Sua formação aqui..."
          value={resume.education}
          onChange={(e) => updateField("education", e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="graduation">Graduação</Label>
        <Input
          id="graduation"
          placeholder="Sua graduação aqui..."
          value={resume.graduation}
          onChange={(e) => updateField("graduation", e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label>Cursos Complementares</Label>

        {resume.courses.map((course, index) => (
          <div key={index} className="flex gap-2">
            <Input
              placeholder="Nome do curso"
              value={course.name}
              onChange={(e) => updateCourse(index, "name", e.target.value)}
            />

            <Input
              type="month"
              value={course.endDate}
              onChange={(e) => updateCourse(index, "endDate", e.target.value)}
            />

            {resume.courses.length > 1 && (
              <button
                type="button"
                onClick={() => removeCourse(index)}
                className="text-sm text-red-500"
              >
                Remover
              </button>
            )}
          </div>
        ))}

        <button
          type="button"
          onClick={addCourse}
          className="text-sm text-blue-600 hover:underline"
        >
          + Adicionar outro curso
        </button>
      </div>

      <div className="space-y-2">
        <Label>Experiência Profissional</Label>

        {resume.experiences.map((exp, index) => (
          <div key={index} className="space-y-2 border p-3 rounded-md">
            <Input
              placeholder="Nome da empresa"
              value={exp.company}
              onChange={(e) =>
                updateExperience(index, "company", e.target.value)
              }
            />

            <Input
              placeholder="Cargo"
              value={exp.role}
              onChange={(e) => updateExperience(index, "role", e.target.value)}
            />

            <div className="flex gap-2">
              <Input
                type="month"
                value={exp.startDate}
                onChange={(e) =>
                  updateExperience(index, "startDate", e.target.value)
                }
              />

              {!exp.current && (
                <Input
                  type="month"
                  value={exp.endDate}
                  onChange={(e) =>
                    updateExperience(index, "endDate", e.target.value)
                  }
                />
              )}
            </div>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={exp.current}
                onChange={(e) =>
                  updateExperience(index, "current", e.target.checked)
                }
              />
              Trabalho atualmente aqui
            </label>

            <Textarea
              placeholder="Descrição das atividades"
              value={exp.description}
              onChange={(e) =>
                updateExperience(index, "description", e.target.value)
              }
            />

            {resume.experiences.length > 1 && (
              <button
                type="button"
                onClick={() => removeExperience(index)}
                className="text-sm text-red-500"
              >
                Remover experiência
              </button>
            )}
          </div>
        ))}

        <button
          type="button"
          onClick={addExperience}
          className="text-sm text-blue-600 hover:underline"
        >
          + Adicionar outra experiência
        </button>
      </div>
    </section>
  );
}
