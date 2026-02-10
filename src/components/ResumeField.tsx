interface ResumeFieldProps {
  label: string;
  value?: string;
}

export function ResumeField({ label, value }: ResumeFieldProps) {
  if (!value) return null; // não mostra se estiver vazio

  return (
    <p className="text-sm text-start">
      <span className="font-semibold">{label}:</span>{" "}
      <span className="text-muted-foreground">{value}</span>
    </p>
  );
}
