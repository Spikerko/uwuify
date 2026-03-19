export default function CopyButton(props: { disabled: boolean; onCopy: () => void }) {
  const { disabled, onCopy } = props;

  return (
    <button
      type="button"
      onClick={onCopy}
      disabled={disabled}
      className="absolute right-3 top-3 inline-flex items-center justify-center rounded-full bg-white/90 px-4 py-2 font-['Sniglet'] text-sm font-extrabold text-slate-700 shadow-[0_12px_30px_-24px_rgba(59,130,246,0.75)] ring-1 ring-white/60 transition hover:-translate-y-0.5 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
    >
      Copy
    </button>
  );
}

