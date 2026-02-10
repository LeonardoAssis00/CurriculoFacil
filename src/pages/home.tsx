import { PersonalDataForm } from "@/components/PersonalDataForm";
import { ResumePreview } from "@/components/preview/ResumePreview";
import { DownloadPdfButton } from "@/components/DownloadPdfButton";

export function Home() {
  return (
    <section className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h1 className="text-xl font-bold mb-4">Preencha seus dados</h1>
          <PersonalDataForm />
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div>
            <h2 className="text-xl font-bold mb-4">Pré visualização</h2>
            <DownloadPdfButton />
          </div>
          <ResumePreview />
        </div>
      </div>

      <div></div>
    </section>
  );
}
