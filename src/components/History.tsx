import SectionHeader from './SectionHeader';

const history = [
  {
    dates: '2024 – now',
    role: 'Computational Biologist (part-time)',
    org: 'Dart Biosciences',
    detail: 'Single-cell multi-omics, model benchmarking and in silico design of regulatory elements for targeted gene delivery.',
  },
  {
    dates: '2022 – now',
    role: 'DPhil, Medical Sciences',
    org: 'University of Oxford',
    detail: 'Risk prediction for hypertrophic cardiomyopathy from genomic, proteomic, clinical and imaging data (UK Biobank, All of Us, HCM Registry).',
  },
  {
    dates: '2023 – 2024',
    role: 'President',
    org: 'Oxford University Biotech Society',
    detail: 'Led a team of 11 and launched the inaugural OxBioHack hackathon.',
  },
  {
    dates: '2018 – 2022',
    role: 'MBiochem, First Class',
    org: 'University of Oxford',
    detail: 'Master’s research: genome-wide CRISPR knockout screening for therapeutic targets in paediatric glioma.',
  },
];

const History = () => (
  <section id="history" className="shell py-10 md:py-14">
    <SectionHeader index="03" title="History" />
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
