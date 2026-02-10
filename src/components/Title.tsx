interface TitleProps {
  title: string;
}

export function Title({ title }: TitleProps) {
  return (
    <div>
      <h3 className="text-xl font-semibold text-gray-800 text-start">
        {title}
      </h3>
    </div>
  );
}
