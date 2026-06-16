import Reveal from "./Reveal";


export default function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <section className="relative pt-40 pb-20 md:pt-48 md:pb-28 border-b border-border overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, var(--gold) 0%, transparent 50%), radial-gradient(circle at 80% 70%, var(--gold) 0%, transparent 50%)",
        }}
      />
      <div className="container-x relative">
        <Reveal>
          <div className="eyebrow mb-6 flex items-center gap-3">
            <span className="gold-rule" />
            {eyebrow}
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] leading-[1] max-w-4xl">{title}</h1>
        </Reveal>
        {intro && (
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-2xl text-lg text-muted-foreground leading-relaxed">{intro}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
