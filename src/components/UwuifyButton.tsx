export default function UwuifyButton(props: {
  disabled: boolean;
  isLoading: boolean;
  onClick: () => void;
}) {
  const { disabled, isLoading, onClick } = props;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="group relative inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-b from-pink-400 to-pink-500 px-8 py-4 font-['Sniglet'] text-xl font-extrabold text-white shadow-[0_18px_45px_-26px_rgba(236,72,153,0.9)] ring-1 ring-white/40 transition-transform duration-150 hover:-translate-y-1 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 sm:w-auto"
    >
      <span className="font-['Kosugi_Maru'] text-lg">(&gt;w&lt;)</span>
      {isLoading ? "Uwuifying…" : "Uwuify!"}
    </button>
  );
}

