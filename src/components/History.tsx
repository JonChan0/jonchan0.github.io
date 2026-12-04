import SectionHeader from './SectionHeader';

const history = [
  {
    dates: '2024 – now',
    role: 'Computational Biologist (part-time)',
    org: 'Dart Biosciences',
    detail: 'Computational biology and applied AI at an early-stage biotech.',
  },
  {
    dates: '2022 – now',
    role: 'DPhil, Medical Sciences',
    org: 'University of Oxford',
    detail: 'Human genetics and blood biomarkers in inherited heart disease.',
  },
  {
    dates: '2023 – 2024',
    role: 'President',
    org: 'Oxford University Biotech Society',
    detail: 'Led the society and launched its first hackathon, OxBioHack.',
  },
  {
    dates: '2018 – 2022',
    role: 'MBiochem, First Class',
    org: 'University of Oxford',
    detail: 'Biochemistry, with master’s research in cancer functional genomics.',
  },
];

const History = () => (
  <section id="history" className="shell py-10 md:py-14">
    <SectionHeader index="04" title="History" />
    <ol>
      {history.map((item) => (
        <li
          key={item.dates + item.org}
          className="grid grid-cols-1 gap-1 border-b border-black/15 py-4 last:border-b-0 sm:grid-cols-[9rem_1fr] sm:gap-6"
        >
          <span className="font-mono text-sm text-[var(--color-muted)] sm:pt-1">{item.dates}</span>
          <div>
            <p className="text-lg font-semibold leading-snug">
              {item.role} <span className="font-normal text-[var(--color-muted)]">· {item.org}</span>
            </p>
            <p className="mt-1 text-base text-[var(--color-muted)]">{item.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  </section>
);

export default History;
