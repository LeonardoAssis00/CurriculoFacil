import { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { ResumePreview } from "./preview/ResumePreview";

export function DownloadPdfButton() {
  const resumeRef = useRef<HTMLDivElement>(null);

  const handleDownload = useReactToPrint({
    contentRef: resumeRef,
    documentTitle: "curriculo",
    pageStyle: `
      @page {
        size: A4;
        margin: 15mm;
      }
      body {
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
    `,
  });

  return (
    <div className="flex flex-col gap-6">
      <ResumePreview ref={resumeRef} />

      <button
        onClick={handleDownload}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 self-center"
      >
        Baixar PDF
      </button>
    </div>
  );
}
