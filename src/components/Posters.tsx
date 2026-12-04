import { ArrowUpRight } from 'lucide-react';
import SectionHeader from './SectionHeader';

const posters = [
  {
    title: 'Prioritising risk factors and biomarkers with Mendelian randomisation',
    venue: 'ASHG',
    year: '2025',
    description: 'Statistical genetics to prioritise modifiable risk factors and biomarkers for hypertrophic cardiomyopathy.',
    image: '/docs/ASHG_Poster_D5_thumb.png',
    link: '/docs/ASHG_Poster_D5.png',
  },
  {
    title: 'Plasma protein biomarkers for risk and severity',
    venue: 'BSCR',
    year: '2025',
    description: 'Known and novel plasma protein biomarkers with utility for risk and severity prediction in hypertrophic cardiomyopathy.',
    image: '/docs/BSCR_Poster_D2_thumb.png',
    link: '/docs/BSCR_Poster_D2.png',
  },
  {
    title: 'Sarcomeric variants and disease heterogeneity',
    venue: 'ISHR',
    year: '2025',
    description: 'Rare sarcomeric variants associated with imaging endophenotypes of worse disease severity in hypertrophic cardiomyopathy.',
    image: '/docs/ISHR_Poster_D3_thumb.png',
    link: '/docs/ISHR_Poster_D3.png',
  },
  {
    title: 'Integrating rare and common genetics for risk prediction',
    venue: 'Genomics England',
    year: '2024',
    description: 'Combined rare and common genetic risk for hypertrophic cardiomyopathy across UK Biobank and the HCM Registry.',
    image: '/docs/GeL_Poster_D5_thumb.png',
    link: '/docs/GeL_Poster_D5.png',
  },
];

const Posters = () => (
  <section id="work" className="shell py-10 md:py-14">
    <SectionHeader index="01" title="Work" note="Conference posters" />
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {posters.map((poster) => (
        <a
          key={poster.link}
          href={poster.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col overflow-hidden rounded-xl border border-black/20 bg-[var(--color-surface)] transition-all hover:-translate-y-0.5 hover:border-black"
        >
          <div className="relative aspect-[16/9] overflow-hidden border-b border-black/10 bg-[var(--color-panel)]">
            <img
              src={poster.image}
              alt={`${poster.venue} ${poster.year} poster: ${poster.title}`}
              loading="lazy"
              className="absolute inset-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] object-contain"
            />
          </div>
          <div className="flex flex-1 flex-col p-5">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-mono text-sm font-bold uppercase tracking-wider text-[var(--color-accent)]">
                {poster.venue}
              </span>
              <span className="font-mono text-sm text-[var(--color-muted)]">{poster.year}</span>
            </div>
            <h3 className="mt-2 text-xl font-semibold leading-snug">{poster.title}</h3>
            <p className="mt-2 text-base text-[var(--color-muted)]">{poster.description}</p>
            <span className="mt-auto flex items-center gap-1 pt-4 font-mono text-sm uppercase tracking-wider">
              View poster
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </a>
      ))}
    </div>
  </section>
);

export default Posters;
