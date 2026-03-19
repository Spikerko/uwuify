export default function ClearButton(props: { onClick: () => void }) {
  const { onClick } = props;

  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex w-full items-center justify-center rounded-full border-2 border-sky-200/70 bg-white/70 px-6 py-3 font-['Sniglet'] text-lg font-extrabold text-slate-700 shadow-[0_16px_42px_-34px_rgba(59,130,246,0.65)] transition hover:-translate-y-0.5 active:scale-95 sm:w-auto"
    >
      Cweaw
    </button>
  );
}

