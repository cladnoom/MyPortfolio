export default function SectionTitle({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="font-cinzel text-xs uppercase tracking-[0.35em] text-yellow-200/70">{eyebrow}</p>
      <h2 className="mt-3 text-4xl text-yellow-50 md:text-5xl">{title}</h2>
      {body ? <p className="mt-4 text-base leading-8 text-white/70">{body}</p> : null}
    </div>
  );
}
