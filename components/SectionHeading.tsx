import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "center" | "left";
  tone?: "light" | "dark";
  id?: string;
};

export default function SectionHeading({ eyebrow, title, intro, align = "center", tone = "light", id }: Props) {
  const center = align === "center";
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-3xl`}>
      <p className={`eyebrow ${center ? "justify-center" : ""}`}>{eyebrow}</p>
      <h2 id={id} className={`heading mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] ${tone === "dark" ? "text-white" : "text-navy"}`}>
        {title}
      </h2>
      {intro && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${tone === "dark" ? "text-white/70" : "text-ink/70"}`}>{intro}</p>
      )}
    </Reveal>
  );
}
