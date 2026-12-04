type Props = {
  index: string;
  title: string;
  note?: string;
};

const SectionHeader = ({ index, title, note }: Props) => (
  <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-black pb-2">
    <h2 className="flex items-baseline gap-3 text-2xl font-semibold md:text-3xl">
      <span className="font-mono text-base font-normal text-[var(--color-accent)]">{index}</span>
      {title}
    </h2>
    {note && <span className="label hidden sm:inline">{note}</span>}
  </div>
);

export default SectionHeader;
