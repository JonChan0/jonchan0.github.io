import { ArrowUpRight } from 'lucide-react';
import SectionHeader from './SectionHeader';

const publications = [
  {
    year: '2026',
    title: 'Biobank-scale plasma proteomics identifies novel biomarkers in hypertrophic cardiomyopathy',
    venue: 'Circulation: Genomic and Precision Medicine',
    role: 'First author',
    summary: 'We measured thousands of blood proteins and found new biomarkers for an inherited heart disease.',
    href: 'https://doi.org/10.1161/CIRCGEN.125.005325',
  },
  {
    year: '2026',
    title: 'Genotype-phenotype correlations identify phenotypic differences in sarcomere mutation-positive hypertrophic cardiomyopathy',
    venue: 'medRxiv (preprint)',
    role: 'First author',
    summary: 'The specific gene behind an inherited heart disease affects how severe it gets.',
    href: 'https://doi.org/10.64898/2026.07.28.26359171',
  },
  {
    year: '2026',
    title: 'H3K27M cooperates with ASCL1 to maintain progenitor states and drive gliomagenesis',
    venue: 'Nature Communications',
    role: 'Co-author',
    summary: 'A histone mutation in childhood brain tumours keeps cancer cells stuck in a stem-like state.',
    href: 'https://doi.org/10.1038/s41467-026-78138-z',
  },
];

const scholarUrl = 'https://scholar.google.com/citations?user=hwdg8aQAAAAJ';

const Publications = () => (
  <section id="publications" className="shell py-8 md:py-12">
    <SectionHeader index="02" title="Publications" />
    <ul>
      {publications.map((pub) => (
        <li key={pub.href} className="border-b border-black/15 last:border-b-0">
          <a
            href={pub.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid grid-cols-1 gap-1 py-5 sm:grid-cols-[9rem_1fr_auto] sm:gap-6"
          >
            <span className="flex gap-2 font-mono text-sm text-[var(--color-muted)] sm:flex-col sm:gap-0 sm:pt-1">
              <span>{pub.year}</span>
              <span className="text-[var(--color-accent)]">{pub.role}</span>
            </span>
            <div>
              <h3 className="text-lg font-semibold leading-snug group-hover:underline group-hover:decoration-[var(--color-accent)] group-hover:decoration-2 group-hover:underline-offset-4">
                {pub.title}
              </h3>
              <p className="mt-1 font-mono text-sm uppercase tracking-wider">{pub.venue}</p>
              <p className="mt-1 text-base text-[var(--color-muted)]">{pub.summary}</p>
            </div>
            <ArrowUpRight
              size={20}
              className="hidden shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:block"
              aria-hidden="true"
            />
          </a>
        </li>
      ))}
    </ul>
    <a
      href={scholarUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="ulink mt-4 inline-flex items-center gap-1 font-mono text-sm uppercase tracking-wider"
    >
      All publications on Google Scholar <ArrowUpRight size={16} />
    </a>
  </section>
);

export default Publications;
