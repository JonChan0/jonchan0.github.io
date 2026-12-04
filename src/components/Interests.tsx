import SectionHeader from './SectionHeader';

const interests = [
  {
    code: 'A1',
    title: 'Computational biology',
    text: 'Making sense of complex biological data to guide early discovery.',
  },
  {
    code: 'A2',
    title: 'AI in biotech R&D',
    text: 'Putting practical AI tools to work in early-stage drug development.',
  },
  {
    code: 'B1',
    title: 'Biomarkers',
    text: 'Blood-based markers that reveal disease risk and progression.',
  },
  {
    code: 'B2',
    title: 'Preventive health',
    text: 'Spotting disease earlier, before it becomes harder to treat.',
  },
];

const Interests = () => (
  <section id="interests" className="shell py-8 md:py-12">
    <SectionHeader index="01" title="Interests" />
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {interests.map((item) => (
        <div
          key={item.code}
          className="flex flex-col rounded-xl border border-black/20 bg-[var(--color-surface)] p-5 transition-colors hover:border-black"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-sm text-[var(--color-muted)]">{item.code}</span>
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
          </div>
          <h3 className="mt-3 text-xl sm:mt-6 font-semibold leading-snug">{item.title}</h3>
          <p className="mt-2 text-base text-[var(--color-muted)]">{item.text}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Interests;
