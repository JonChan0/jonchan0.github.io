import { FileText, Mail } from 'lucide-react';

const Contact = () => (
  <section id="contact" className="shell py-6">
    <div className="grid-bg flex flex-col gap-5 rounded-xl border border-black bg-[var(--color-panel)] p-6 md:flex-row md:items-center md:justify-between md:p-8">
      <div>
        <p className="label flex items-center gap-2">
          <span className="font-mono text-[var(--color-accent)]">02</span> Contact
        </p>
        <h2 className="mt-2 text-2xl font-semibold md:text-3xl">
          Ready to <span className="text-[var(--color-accent)]">translate</span>.
        </h2>
        <p className="mt-1 max-w-[48ch] text-base text-[var(--color-muted)]">
          Open to conversations about computational biology and applied AI in early-stage drug development.
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-3">
        <a href="/docs/CV_JonathanChan.pdf" target="_blank" rel="noopener noreferrer" className="key key-accent">
          <FileText size={16} /> CV
        </a>
        <a href="mailto:jonathan.chan0@protonmail.com" className="key">
          <Mail size={16} /> Email
        </a>
      </div>
    </div>
  </section>
);

export default Contact;
