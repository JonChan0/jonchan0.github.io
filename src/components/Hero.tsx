import { motion } from 'framer-motion';
import { FileText, Mail } from 'lucide-react';

const Hero = () => (
  <section id="top" className="shell pt-10 pb-8 md:pt-16 md:pb-10">
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col-reverse gap-8 md:flex-row md:items-start md:gap-12"
    >
      <div className="flex-1">
        <p className="label mb-4">DPhil, University of Oxford / Computational Biologist</p>
        <h1 className="max-w-[20ch] text-4xl font-semibold leading-[1.05] md:text-6xl">
          Computational biology and AI for{' '}
          <span className="text-[var(--color-accent)]">early-stage biotech</span>.
        </h1>
        <p className="mt-6 max-w-[58ch] text-lg text-[var(--color-muted)] md:text-xl">
          I turn human genetic, multi-omic and clinical data into decisions about what to build and test next.
          At Oxford I model disease risk from population-scale genetics and proteomics; at an early-stage biotech
          I benchmark and prototype AI models for single-cell data and in silico design.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="/docs/CV_JonathanChan.pdf" target="_blank" rel="noopener noreferrer" className="key key-accent">
            <FileText size={16} /> CV
          </a>
          <a href="mailto:jonathan.chan0@protonmail.com" className="key">
            <Mail size={16} /> Email
          </a>
        </div>
      </div>

      <div className="shrink-0 self-start">
        <div className="rounded-xl border border-black/80 bg-[var(--color-surface)] p-2">
          <img
            src="/docs/headshot_crop.jpg"
            alt="Jonathan H Chan presenting at a research symposium"
            className="h-56 w-44 rounded-lg object-cover md:h-72 md:w-56"
          />
          <div className="mt-2 flex items-center justify-between px-1 font-mono text-xs uppercase text-[var(--color-muted)]">
            <span>JHC</span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
              Oxford, UK
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  </section>
);

export default Hero;
